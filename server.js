const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configuración de la base de datos
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'software_analyzer',
    port: process.env.DB_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

let pool;

// Crear pool de conexiones
async function initDatabase() {
    try {
        pool = mysql.createPool(dbConfig);
        console.log('✓ Conexión a MySQL establecida');
    } catch (error) {
        console.error('Error al conectar a MySQL:', error);
        process.exit(1);
    }
}

// Función para analizar especificación con IA
async function analizarConIA(especificacion) {
    try {
        const prompt = `Eres un analista de software experto. Analiza la siguiente especificación y genera ÚNICAMENTE un objeto JSON válido, sin texto adicional antes o después.

ESPECIFICACIÓN:
${especificacion}

Responde SOLO con este formato JSON exacto (sin markdown, sin explicaciones):
{
  "procesos": [
    {
      "nombre": "Nombre del proceso",
      "descripcion": "Descripción detallada",
      "subprocesos": [
        {
          "nombre": "Nombre del subproceso",
          "descripcion": "Descripción del subproceso",
          "casos_uso": [
            {
              "nombre": "Nombre del caso de uso",
              "descripcion": "Descripción del caso de uso",
              "actor_principal": "Actor principal",
              "tipo_caso_uso": 1,
              "precondiciones": "Precondiciones necesarias",
              "postcondiciones": "Resultado esperado",
              "criterios_de_aceptacion": "Criterios para considerar el caso de uso exitoso"
            }
          ]
        }
      ]
    }
  ]
}

REGLAS IMPORTANTES:
- tipo_caso_uso debe ser: 1 (Funcional), 2 (No Funcional), o 3 (Sistema)
- Los casos de uso DEBEN estar dentro de los subprocesos
- Identifica todos los procesos principales, sus subprocesos y casos de uso
- Tu respuesta debe ser SOLO el objeto JSON
- NO agregues texto explicativo, comentarios o markdown
- NO uses bloques de código con \`\`\`
- Empieza directamente con { y termina con }`;

        const response = await axios.post(
            'https://openrouter.ai/api/v1/chat/completions',
            {
                model: 'qwen/qwen-2.5-coder-32b-instruct:free',
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ]
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'http://localhost:3000',
                    'X-Title': 'Software Analyzer'
                }
            }
        );

        const contenido = response.data.choices[0].message.content;
        
        // Extraer JSON de la respuesta (manejo robusto de diferentes formatos)
        let jsonStr = contenido.trim();
        
        // Buscar inicio y fin del JSON
        const jsonStart = jsonStr.indexOf('{');
        const jsonEnd = jsonStr.lastIndexOf('}');
        
        if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
            jsonStr = jsonStr.substring(jsonStart, jsonEnd + 1);
        } else {
            // Si no se encuentra JSON, intentar eliminar markdown
            if (jsonStr.startsWith('```json')) {
                jsonStr = jsonStr.substring(7);
            } else if (jsonStr.startsWith('```')) {
                jsonStr = jsonStr.substring(3);
            }
            
            if (jsonStr.endsWith('```')) {
                jsonStr = jsonStr.substring(0, jsonStr.lastIndexOf('```'));
            }
            
            jsonStr = jsonStr.trim();
        }
        
        // Intentar parsear el JSON
        try {
            const analisis = JSON.parse(jsonStr);
            return analisis;
        } catch (parseError) {
            console.error('Error al parsear JSON:', parseError);
            console.error('Contenido recibido:', contenido);
            throw new Error('La IA no generó un JSON válido. Intenta de nuevo.');
        }
    } catch (error) {
        console.error('Error al llamar a OpenRouter API:', error.response?.data || error.message);
        throw new Error('Error al procesar con IA: ' + (error.response?.data?.error?.message || error.message));
    }
}

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Ruta para analizar especificación
app.post('/api/analizar', async (req, res) => {
    const connection = await pool.getConnection();
    
    try {
        const { especificacion } = req.body;

        if (!especificacion || especificacion.trim() === '') {
            return res.status(400).json({ error: 'La especificación no puede estar vacía' });
        }

        console.log('Analizando especificación con IA...');
        const analisis = await analizarConIA(especificacion);

        await connection.beginTransaction();

        // Insertar especificación
        const [resultEspec] = await connection.execute(
            'INSERT INTO especificaciones (especificacion_original) VALUES (?)',
            [especificacion]
        );
        const especificacionId = resultEspec.insertId;

        // Insertar procesos, subprocesos y casos de uso
        if (analisis.procesos && Array.isArray(analisis.procesos)) {
            for (let i = 0; i < analisis.procesos.length; i++) {
                const proceso = analisis.procesos[i];
                
                // Insertar proceso
                const [resultProceso] = await connection.execute(
                    'INSERT INTO proceso (id_especificacion, nombre, descripcion) VALUES (?, ?, ?)',
                    [especificacionId, proceso.nombre, proceso.descripcion || '']
                );
                const procesoId = resultProceso.insertId;

                // Insertar subprocesos y sus casos de uso
                if (proceso.subprocesos && Array.isArray(proceso.subprocesos)) {
                    for (let j = 0; j < proceso.subprocesos.length; j++) {
                        const subproceso = proceso.subprocesos[j];
                        
                        // Insertar subproceso
                        const [resultSubproceso] = await connection.execute(
                            'INSERT INTO subproceso (id_proceso, nombre, descripcion) VALUES (?, ?, ?)',
                            [procesoId, subproceso.nombre, subproceso.descripcion || '']
                        );
                        const subprocesoId = resultSubproceso.insertId;

                        // Insertar casos de uso del subproceso
                        if (subproceso.casos_uso && Array.isArray(subproceso.casos_uso)) {
                            for (let k = 0; k < subproceso.casos_uso.length; k++) {
                                const casoUso = subproceso.casos_uso[k];
                                await connection.execute(
                                    'INSERT INTO caso_uso (id_subproceso, nombre, descripcion, actor_principal, tipo_caso_uso, precondiciones, postcondiciones, criterios_de_aceptacion) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                                    [
                                        subprocesoId,
                                        casoUso.nombre,
                                        casoUso.descripcion || '',
                                        casoUso.actor_principal || '',
                                        casoUso.tipo_caso_uso || 1,
                                        casoUso.precondiciones || '',
                                        casoUso.postcondiciones || '',
                                        casoUso.criterios_de_aceptacion || ''
                                    ]
                                );
                            }
                        }
                    }
                }
            }
        }

        await connection.commit();

        // Obtener datos completos para respuesta
        const datosCompletos = await obtenerEspecificacionCompleta(especificacionId);

        res.json({
            mensaje: 'Análisis completado y guardado exitosamente',
            especificacion_id: especificacionId,
            datos: datosCompletos
        });

    } catch (error) {
        await connection.rollback();
        console.error('Error:', error);
        res.status(500).json({ error: error.message || 'Error al procesar la solicitud' });
    } finally {
        connection.release();
    }
});

// Función auxiliar para obtener especificación completa
async function obtenerEspecificacionCompleta(especificacionId) {
    const [especificacion] = await pool.execute(
        'SELECT * FROM especificaciones WHERE id_especificacion = ?',
        [especificacionId]
    );

    const [procesos] = await pool.execute(
        'SELECT * FROM proceso WHERE id_especificacion = ?',
        [especificacionId]
    );

    for (let proceso of procesos) {
        const [subprocesos] = await pool.execute(
            'SELECT * FROM subproceso WHERE id_proceso = ?',
            [proceso.id_proceso]
        );
        
        // Para cada subproceso, obtener sus casos de uso
        for (let subproceso of subprocesos) {
            const [casosUso] = await pool.execute(
                'SELECT * FROM caso_uso WHERE id_subproceso = ?',
                [subproceso.id_subproceso]
            );
            subproceso.casos_uso = casosUso;
        }
        
        proceso.subprocesos = subprocesos;
    }

    return {
        especificacion: especificacion[0],
        procesos: procesos
    };
}

// Ruta para obtener todas las especificaciones
app.get('/api/especificaciones', async (req, res) => {
    try {
        const [especificaciones] = await pool.execute(
            'SELECT id_especificacion as id, LEFT(especificacion_original, 100) as preview, fecha_creacion FROM especificaciones ORDER BY fecha_creacion DESC'
        );
        res.json(especificaciones);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error al obtener especificaciones' });
    }
});

// Ruta para obtener detalle de una especificación
app.get('/api/especificaciones/:id', async (req, res) => {
    try {
        const especificacionId = req.params.id;
        const datos = await obtenerEspecificacionCompleta(especificacionId);
        res.json(datos);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error al obtener la especificación' });
    }
});

// Iniciar servidor
initDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`✓ Servidor corriendo en http://localhost:${PORT}`);
    });
});

