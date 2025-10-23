const API_URL = 'http://localhost:3000/api';

// Elementos del DOM
const btnAnalizar = document.getElementById('btnAnalizar');
const especificacionInput = document.getElementById('especificacion');
const resultadoDiv = document.getElementById('resultado');
const contenidoResultadoDiv = document.getElementById('contenidoResultado');
const errorDiv = document.getElementById('error');
const historialDiv = document.getElementById('historial');

// Event Listeners
btnAnalizar.addEventListener('click', analizarEspecificacion);
document.addEventListener('DOMContentLoaded', cargarHistorial);

// Función principal para analizar
async function analizarEspecificacion() {
    const especificacion = especificacionInput.value.trim();

    if (!especificacion) {
        mostrarError('Por favor, ingresa una especificación de software.');
        return;
    }

    // Mostrar estado de carga
    btnAnalizar.disabled = true;
    btnAnalizar.querySelector('.btn-text').textContent = 'Analizando...';
    btnAnalizar.querySelector('.spinner').style.display = 'block';
    ocultarError();
    resultadoDiv.style.display = 'none';

    try {
        const response = await fetch(`${API_URL}/analizar`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ especificacion })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Error al procesar la solicitud');
        }

        // Mostrar resultados
        mostrarResultados(data.datos);
        
        // Actualizar historial
        cargarHistorial();

        // Limpiar input
        especificacionInput.value = '';

    } catch (error) {
        console.error('Error completo:', error);
        const mensajeError = error.message || 'Error desconocido al analizar';
        mostrarError(mensajeError);
    } finally {
        // Restaurar estado del botón
        btnAnalizar.disabled = false;
        btnAnalizar.querySelector('.btn-text').textContent = 'Analizar con IA';
        btnAnalizar.querySelector('.spinner').style.display = 'none';
    }
}

// Mostrar resultados en el DOM
function mostrarResultados(datos) {
    let html = '';

    if (!datos.procesos || datos.procesos.length === 0) {
        html = '<p class="empty-state">No se encontraron procesos en el análisis.</p>';
    } else {
        datos.procesos.forEach(proceso => {
            html += `
                <div class="proceso">
                    <h3>${escapeHtml(proceso.nombre)}</h3>
                    <p class="proceso-descripcion">${escapeHtml(proceso.descripcion)}</p>
                    
                    ${proceso.subprocesos && proceso.subprocesos.length > 0 ? `
                        <div class="subprocesos">
                            <h4>📋 Subprocesos y Casos de Uso:</h4>
                            ${proceso.subprocesos.map(sub => `
                                <div class="subproceso">
                                    <div class="subproceso-nombre">${escapeHtml(sub.nombre)}</div>
                                    <div class="subproceso-descripcion">${escapeHtml(sub.descripcion)}</div>
                                    
                                    ${sub.casos_uso && sub.casos_uso.length > 0 ? `
                                        <div class="casos-uso">
                                            <h5>✅ Casos de Uso:</h5>
                                            ${sub.casos_uso.map(caso => `
                                                <div class="caso-uso">
                                                    <div class="caso-uso-nombre">${escapeHtml(caso.nombre)}</div>
                                                    <div class="caso-uso-detalle">
                                                        ${caso.descripcion ? `<p><strong>Descripción:</strong> ${escapeHtml(caso.descripcion)}</p>` : ''}
                                                        ${caso.actor_principal ? `<p><strong>Actor Principal:</strong> ${escapeHtml(caso.actor_principal)}</p>` : ''}
                                                        ${caso.tipo_caso_uso ? `<p><strong>Tipo:</strong> ${getTipoCasoUso(caso.tipo_caso_uso)}</p>` : ''}
                                                        ${caso.precondiciones ? `<p><strong>Precondiciones:</strong> ${escapeHtml(caso.precondiciones)}</p>` : ''}
                                                        ${caso.postcondiciones ? `<p><strong>Postcondiciones:</strong> ${escapeHtml(caso.postcondiciones)}</p>` : ''}
                                                        ${caso.criterios_de_aceptacion ? `<p><strong>Criterios de Aceptación:</strong> ${escapeHtml(caso.criterios_de_aceptacion)}</p>` : ''}
                                                    </div>
                                                </div>
                                            `).join('')}
                                        </div>
                                    ` : ''}
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                </div>
            `;
        });
    }

    contenidoResultadoDiv.innerHTML = html;
    resultadoDiv.style.display = 'block';
    
    // Scroll suave al resultado
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Cargar historial de especificaciones
async function cargarHistorial() {
    try {
        const response = await fetch(`${API_URL}/especificaciones`);
        const especificaciones = await response.json();

        if (especificaciones.length === 0) {
            historialDiv.innerHTML = '<p class="empty-state">No hay análisis previos</p>';
            return;
        }

        const html = especificaciones.map(espec => `
            <div class="historial-item" onclick="verDetalle(${espec.id})">
                <div class="historial-item-preview">${escapeHtml(espec.preview)}...</div>
                <div class="historial-item-fecha">${formatearFecha(espec.fecha_creacion)}</div>
            </div>
        `).join('');

        historialDiv.innerHTML = html;
    } catch (error) {
        console.error('Error al cargar historial:', error);
    }
}

// Ver detalle de una especificación
async function verDetalle(id) {
    try {
        const response = await fetch(`${API_URL}/especificaciones/${id}`);
        const datos = await response.json();
        
        mostrarResultados(datos);
        
        // Scroll al resultado
        resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (error) {
        mostrarError('Error al cargar el detalle de la especificación');
    }
}

// Utilidades
function mostrarError(mensaje) {
    errorDiv.textContent = '⚠️ ' + mensaje;
    errorDiv.style.display = 'block';
    setTimeout(() => {
        ocultarError();
    }, 5000);
}

function ocultarError() {
    errorDiv.style.display = 'none';
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text ? text.replace(/[&<>"']/g, m => map[m]) : '';
}

function formatearFecha(fecha) {
    const date = new Date(fecha);
    return date.toLocaleString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getTipoCasoUso(tipo) {
    const tipos = {
        1: '🔵 Funcional',
        2: '🟡 No Funcional',
        3: '🟢 Sistema'
    };
    return tipos[tipo] || 'Desconocido';
}

