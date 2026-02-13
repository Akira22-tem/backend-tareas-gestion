// ============================================
// PRUEBAS UNITARIAS - TDD
// ============================================

// PRUEBA 1: Validación de campos obligatorios
describe('Validación de Tarea', () => {
  test('Debe rechazar una tarea sin campos obligatorios', () => {
    const tareaIncompleta = {
      titulo: 'Test',
    };

    const resultado = validarTarea(tareaIncompleta);

    expect(resultado.valido).toBe(false);
    expect(resultado.errores.length).toBeGreaterThan(0);
  });

  test('Debe aceptar una tarea completa', () => {
    const tareaCompleta = {
      titulo: 'Tarea completa',
      descripcion: 'Descripción válida de al menos 10 caracteres',
      fechaLimite: new Date('2024-12-31'),
      prioridad: 'Alta',
      estado: 'Pendiente',
    };

    const resultado = validarTarea(tareaCompleta);

    expect(resultado.valido).toBe(true);
    expect(resultado.errores).toHaveLength(0);
  });
});

// FUNCIONES DE VALIDACIÓN
function validarTarea(tarea) {
  const errores = [];

  if (!tarea.titulo || tarea.titulo.trim() === '') {
    errores.push('titulo es requerido');
  }

  if (!tarea.descripcion || tarea.descripcion.length < 10) {
    errores.push('descripcion debe tener al menos 10 caracteres');
  }

  if (!tarea.fechaLimite) {
    errores.push('fechaLimite es requerida');
  }

  if (!tarea.prioridad) {
    errores.push('prioridad es requerida');
  }

  const prioridadesValidas = ['Alta', 'Media', 'Baja'];
  if (tarea.prioridad && !prioridadesValidas.includes(tarea.prioridad)) {
    errores.push('prioridad inválida');
  }

  return {
    valido: errores.length === 0,
    errores: errores,
  };
}

module.exports = { validarTarea };
