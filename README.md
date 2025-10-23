# 🤖 Analizador de Especificaciones de Software con IA

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-v14+-green?logo=node.js)
![MySQL](https://img.shields.io/badge/MySQL-v5.7+-blue?logo=mysql)
![Express](https://img.shields.io/badge/Express.js-4.x-lightgrey?logo=express)
![License](https://img.shields.io/badge/License-ISC-blue)
![AI](https://img.shields.io/badge/AI-OpenRouter-purple)

</div>

Una aplicación web completa que utiliza Inteligencia Artificial para analizar especificaciones de software y generar automáticamente procesos, subprocesos y casos de uso, almacenándolos en una base de datos MySQL.

---

## 🚀 Inicio Rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar base de datos
mysql -u root -p < database.sql

# 3. Copiar y configurar variables de entorno
cp env.example .env
# Edita .env con tus credenciales

# 4. Iniciar aplicación
npm start
```

> 📌 **Importante:** Necesitarás una API key de [OpenRouter](https://openrouter.ai) y configurar la política de privacidad para modelos gratuitos.

---

## 📑 Tabla de Contenidos

- [🚀 Inicio Rápido](#-inicio-rápido)
- [📋 Características](#-características)
- [🛠️ Tecnologías Utilizadas](#️-tecnologías-utilizadas)
- [📦 Requisitos Previos](#-requisitos-previos)
- [🚀 Instalación](#-instalación)
- [▶️ Ejecución](#️-ejecución)
- [📖 Uso](#-uso)
- [🗄️ Estructura de la Base de Datos](#️-estructura-de-la-base-de-datos)
- [🌐 Endpoints API](#-endpoints-api)
- [🎨 Características de la Interfaz](#-características-de-la-interfaz)
- [🔧 Solución de Problemas](#-solución-de-problemas)
- [📝 Notas Adicionales](#-notas-adicionales)
- [🤝 Contribuciones](#-contribuciones)
- [🔗 Enlaces Útiles](#-enlaces-útiles)

## 📋 Características

- ✨ Interfaz web moderna y responsiva
- 🤖 Integración con OpenRouter AI (modelos gratuitos)
- 💾 Almacenamiento persistente en MySQL
- 📊 Análisis automático de especificaciones
- 📝 Generación de procesos, subprocesos y casos de uso
- 📜 Historial de análisis previos
- 🔍 Vista detallada de cada análisis

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **MySQL2** - Cliente de base de datos
- **Axios** - Cliente HTTP para API
- **dotenv** - Gestión de variables de entorno
- **CORS** - Habilitación de recursos compartidos

### Frontend
- **HTML5** - Estructura
- **CSS3** - Estilos modernos con gradientes
- **JavaScript** (Vanilla) - Lógica del cliente

### IA
- **OpenRouter API** - Gateway para modelos de IA

#### Modelos Gratuitos (requieren configurar privacidad):
- 🥇 **`qwen/qwen-2.5-coder-32b-instruct:free`** (predeterminado - MEJOR para análisis técnico)
- 🥈 **`deepseek/deepseek-chat-v3.1:free`** (671B parámetros, 128K contexto)
- 🥉 **`openai/gpt-3.5-turbo:free`** (consistente y confiable)
- `google/gemini-2.0-flash-exp:free` (rápido)
- `meta-llama/llama-3.2-3b-instruct:free` (ligero)

#### Modelos de Pago (no requieren configuración especial):
- `openai/gpt-3.5-turbo` (~$0.50-1.50/M tokens)
- `anthropic/claude-3-haiku` (~$0.25-1.25/M tokens)
- `google/gemini-flash-1.5` (~$0.075-0.30/M tokens)

> 💡 **Nota:** Puedes cambiar el modelo editando la línea 99 en `server.js`

## 📦 Requisitos Previos

- **Node.js** v14 o superior
- **MySQL** v5.7 o superior
- **npm** o **yarn**
- Cuenta en [OpenRouter](https://openrouter.ai) para obtener API key

## 🚀 Instalación

### 1. Clonar o descargar el proyecto

```bash
git clone <url-del-repositorio>
cd ConIA
```

O simplemente navega a la carpeta del proyecto si ya lo descargaste.

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar MySQL

Ejecuta el script SQL para crear la base de datos y tablas:

```bash
mysql -u root -p < database.sql
```

O manualmente en MySQL:

```sql
source database.sql
```

### 4. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto (puedes copiar `env.example`):

```env
# Configuración de la Base de Datos MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=software_analyzer
DB_PORT=3306

# OpenRouter API
OPENROUTER_API_KEY=tu_api_key_aqui

# Puerto del servidor
PORT=3000
```

### 5. Obtener y configurar API Key de OpenRouter

1. Visita [https://openrouter.ai](https://openrouter.ai)
2. Crea una cuenta o inicia sesión
3. Ve a la sección de **API Keys**
4. Genera una nueva API key
5. Copia la key en tu archivo `.env`

#### ⚠️ IMPORTANTE para modelos gratuitos:

6. Ve a [Privacy Settings](https://openrouter.ai/settings/privacy)
7. Cambia tu **Data Policy** de "Strict" a **"Allow free models"**
8. Guarda los cambios

> ℹ️ Los modelos gratuitos requieren que permitas compartir tus consultas para entrenamiento de IA. Si prefieres no compartir datos, puedes usar modelos de pago.

## ▶️ Ejecución

### Modo Desarrollo (con recarga automática)

```bash
npm run dev
```

> 🔄 Usa `nodemon` para reiniciar automáticamente el servidor cuando detecta cambios en los archivos.

### Modo Producción

```bash
npm start
```

> 🚀 Ejecuta el servidor sin recarga automática, ideal para entornos productivos.

---

✅ **La aplicación estará disponible en:** [`http://localhost:3000`](http://localhost:3000)

### Verificación de la Instalación

Si todo está configurado correctamente, deberías ver en la consola:

```
Servidor corriendo en http://localhost:3000
Base de datos conectada exitosamente
```

## 📖 Uso

### Paso a Paso

#### 1. **Abre tu navegador**
Navega a `http://localhost:3000`

#### 2. **Ingresa una especificación**
Escribe o pega una especificación de software en el cuadro de texto. 

**Ejemplo de especificación:**

```
Necesito un sistema de gestión de biblioteca que permita a los usuarios 
buscar libros por título, autor o categoría. Los usuarios deben poder 
registrarse, realizar préstamos de libros, ver su historial de préstamos 
y recibir notificaciones cuando un libro esté próximo a vencerse. Los 
bibliotecarios deben poder agregar nuevos libros, gestionar devoluciones 
y generar reportes de actividad.
```

#### 3. **Analizar con IA**
Haz clic en el botón **"Analizar con IA"** y espera el procesamiento.

> ⏱️ **Tiempo estimado:** 10-30 segundos dependiendo del modelo y complejidad

#### 4. **Revisa los resultados**
El sistema generará automáticamente:

- 📂 **Procesos principales** identificados en la especificación
- 🔄 **Subprocesos** para cada proceso
- 📋 **Casos de uso detallados** con:
  - 👤 **Actor principal**
  - 🏷️ **Tipo de caso de uso** (Funcional, No Funcional o Sistema)
  - ✅ **Precondiciones**
  - ✅ **Postcondiciones**
  - 🎯 **Criterios de aceptación**

#### 5. **Consulta el historial**
En la parte inferior de la página encontrarás:
- 📜 Lista de todos los análisis previos
- 📅 Fecha de creación de cada análisis
- 👁️ Botón para ver detalles completos de cada análisis

### Consejos para mejores resultados

💡 **Especificaciones detalladas:** Mientras más detallada sea tu especificación, más preciso será el análisis.

💡 **Actores claros:** Menciona explícitamente los tipos de usuarios (administrador, usuario, cliente, etc.).

💡 **Requisitos concretos:** Incluye requisitos funcionales y no funcionales específicos.

## 🗄️ Estructura de la Base de Datos

### Jerarquía de Datos

```
📄 Especificación
    └─ 📂 Proceso
        └─ 🔄 Subproceso
            └─ 📋 Caso de Uso
```

### Tabla: `especificaciones`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id_especificacion` | INT (PK, AUTO_INCREMENT) | ID único de la especificación |
| `especificacion_original` | TEXT | Texto original ingresado por el usuario |
| `fecha_creacion` | TIMESTAMP | Fecha y hora de creación |

### Tabla: `proceso`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id_proceso` | INT (PK, AUTO_INCREMENT) | ID único del proceso |
| `id_especificacion` | INT (FK) | Referencia a especificaciones |
| `nombre` | NVARCHAR(150) | Nombre del proceso |
| `descripcion` | TEXT | Descripción detallada del proceso |

### Tabla: `subproceso`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id_subproceso` | INT (PK, AUTO_INCREMENT) | ID único del subproceso |
| `id_proceso` | INT (FK, NOT NULL) | Referencia a proceso |
| `nombre` | NVARCHAR(150) | Nombre del subproceso |
| `descripcion` | TEXT | Descripción del subproceso |

### Tabla: `caso_uso`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id_caso_uso` | INT (PK, AUTO_INCREMENT) | ID único del caso de uso |
| `id_subproceso` | INT (FK, NOT NULL) | Referencia a subproceso |
| `nombre` | NVARCHAR(150) | Nombre del caso de uso |
| `descripcion` | TEXT | Descripción detallada |
| `actor_principal` | NVARCHAR(150) | Actor principal del caso de uso |
| `tipo_caso_uso` | INT | 1=Funcional, 2=No Funcional, 3=Sistema |
| `precondiciones` | TEXT | Condiciones previas necesarias |
| `postcondiciones` | TEXT | Estado resultante tras ejecución |
| `criterios_de_aceptacion` | TEXT | Criterios de validación del éxito |

> 📌 **Nota:** La estructura sigue una jerarquía de 4 niveles con integridad referencial mediante llaves foráneas.

## 🌐 Endpoints API

### `POST /api/analizar`
Analiza una especificación con IA y guarda los resultados.

**Body:**
```json
{
  "especificacion": "Texto de la especificación..."
}
```

**Response:**
```json
{
  "mensaje": "Análisis completado y guardado exitosamente",
  "especificacion_id": 1,
  "datos": {
    "especificacion": {
      "id_especificacion": 1,
      "especificacion_original": "...",
      "fecha_creacion": "2025-10-23T12:00:00.000Z"
    },
    "procesos": [
      {
        "id_proceso": 1,
        "nombre": "Gestión de Usuarios",
        "descripcion": "...",
        "subprocesos": [
          {
            "id_subproceso": 1,
            "nombre": "Registro de Usuario",
            "descripcion": "...",
            "casos_uso": [
              {
                "id_caso_uso": 1,
                "nombre": "Registrar Nuevo Usuario",
                "descripcion": "...",
                "actor_principal": "Usuario",
                "tipo_caso_uso": 1,
                "precondiciones": "...",
                "postcondiciones": "...",
                "criterios_de_aceptacion": "..."
              }
            ]
          }
        ]
      }
    ]
  }
}
```

### `GET /api/especificaciones`
Obtiene todas las especificaciones (preview).

**Response:**
```json
[
  {
    "id": 1,
    "preview": "Necesito un sistema de gestión...",
    "fecha_creacion": "2025-10-23T12:00:00.000Z"
  }
]
```

### `GET /api/especificaciones/:id`
Obtiene el detalle completo de una especificación con todos sus procesos, subprocesos y casos de uso.

**Response:**
```json
{
  "especificacion": {
    "id_especificacion": 1,
    "especificacion_original": "...",
    "fecha_creacion": "2025-10-23T12:00:00.000Z"
  },
  "procesos": [
    {
      "id_proceso": 1,
      "nombre": "Gestión de Usuarios",
      "descripcion": "...",
      "subprocesos": [
        {
          "id_subproceso": 1,
          "nombre": "Registro de Usuario",
          "descripcion": "...",
          "casos_uso": [
            {
              "id_caso_uso": 1,
              "nombre": "Registrar Nuevo Usuario",
              "descripcion": "...",
              "actor_principal": "Usuario",
              "tipo_caso_uso": 1,
              "precondiciones": "...",
              "postcondiciones": "...",
              "criterios_de_aceptacion": "..."
            }
          ]
        }
      ]
    }
  ]
}
```

## 🎨 Características de la Interfaz

- ✨ Diseño moderno con gradientes
- 📱 Totalmente responsiva (móvil, tablet, desktop)
- 🎯 Feedback visual en tiempo real
- ⚡ Animaciones suaves
- 🔄 Spinner de carga durante el análisis
- 🎨 Código con colores diferenciados para mejor legibilidad
- 📜 Scroll suave automático a los resultados

## 🔧 Solución de Problemas

### ❌ Error de conexión a MySQL

```
Error: connect ECONNREFUSED
```

**Solución:**
- ✅ Verifica que MySQL esté corriendo: `mysql -u root -p`
- ✅ Confirma las credenciales en el archivo `.env`
- ✅ Asegúrate de que el puerto sea el correcto (por defecto: 3306)
- ✅ Verifica que la base de datos `software_analyzer` exista

### ❌ Error de API de OpenRouter (401)

```
Error: Request failed with status code 401
```

**Solución:**
- ✅ Verifica que tu API key sea correcta en el archivo `.env`
- ✅ Confirma que la API key esté activa en tu cuenta de OpenRouter
- ✅ Asegúrate de que no tenga espacios al inicio o final
- ✅ Reinicia el servidor después de modificar el `.env`

### ❌ Error: "No endpoints found matching your data policy"

```
Error: No endpoints found matching your data policy (Free model publication)
```

**Causa:** Los modelos gratuitos requieren que permitas compartir datos para entrenamiento.

**Solución:**
1. Ve a: https://openrouter.ai/settings/privacy
2. Cambia tu **Data Policy** de "Strict" a **"Allow free models"**
3. Guarda los cambios
4. Reinicia tu aplicación

**Alternativa:** Usa un modelo de pago si tienes créditos (edita `server.js` línea 99):
```javascript
model: 'openai/gpt-3.5-turbo',  // Económico, ~$0.50-1.50 por millón de tokens
```

### ❌ Error: "model is not a valid model ID"

```
Error: deepseek/deepseek-chat-free is not a valid model ID
```

**Causa:** El ID del modelo ha cambiado o no está disponible.

**Solución:** Usa uno de estos modelos actualizados (edita `server.js` línea 99):
- 🥇 `qwen/qwen-2.5-coder-32b-instruct:free` ✅ (predeterminado - MEJOR opción)
- 🥈 `deepseek/deepseek-chat-v3.1:free` (muy potente)
- 🥉 `openai/gpt-3.5-turbo:free` (consistente)
- `google/gemini-2.0-flash-exp:free` (rápido)
- `meta-llama/llama-3.2-3b-instruct:free` (ligero)

> ⚠️ Reinicia el servidor después de cualquier cambio en `server.js`

### ❌ La IA no responde en formato JSON

**Causa:** Algunos modelos pueden variar en su formato de respuesta.

**Solución:**
- ✅ El código incluye parsing flexible para manejar diferentes formatos
- ✅ Si persiste, prueba con `qwen/qwen-2.5-coder-32b-instruct:free` (el más confiable)
- ✅ Verifica los logs del servidor para ver la respuesta exacta de la IA

## 📝 Notas Adicionales

### Sobre los Modelos de IA
- 🆓 **Modelos gratuitos:** Requieren configurar la política de privacidad en OpenRouter (permite compartir datos para entrenamiento)
- ⏱️ **Tiempos de respuesta:** Varían según el modelo seleccionado (generalmente 10-30 segundos)
- 🏆 **Qwen 2.5 Coder** (predeterminado) es especializado en análisis técnico y genera JSON muy consistente
- 📊 **Rate limits:** Los modelos gratuitos tienen límites de uso por minuto/hora

### Sobre la Aplicación
- 🛡️ **Manejo de errores:** Incluye gestión robusta de errores y parsing flexible de respuestas
- 💾 **Integridad de datos:** Todas las operaciones de BD usan transacciones para garantizar consistencia
- 🔄 **Formato JSON:** El sistema parsea respuestas de IA incluso si no están en formato JSON perfecto

## 🤝 Contribuciones

Este proyecto fue creado como parte de un examen técnico. Siéntete libre de hacer fork y mejorarlo.

### Ideas para Mejoras

- 📊 Exportar análisis a PDF o Word
- 🎨 Diagramas UML automáticos
- 👥 Soporte multiusuario con autenticación
- 🌍 Internacionalización (i18n)
- 📱 Aplicación móvil
- 🔍 Búsqueda avanzada en el historial
- 📈 Dashboard con estadísticas

## 📄 Licencia

ISC

## 👨‍💻 Autor

Desarrollado con ❤️ usando IA y tecnologías modernas

---

## 🔗 Enlaces Útiles

- [OpenRouter Documentation](https://openrouter.ai/docs)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Express.js Guide](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)

---

<div align="center">

### **¡Disfruta analizando tus especificaciones de software con IA!** 🚀

**Si te fue útil, no olvides darle una ⭐ al proyecto**

</div>

