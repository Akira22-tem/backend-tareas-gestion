// ============================================
// PRUEBAS UNITARIAS - TDD (Backend)
// Patrón: Arrange - Act - Assert
// ============================================

// ARRANGE: Función para validar tareas
function validarTarea(tarea) {
  const errores = [];

  // Validar título
  if (!tarea.titulo || tarea.titulo.trim().length < 3) {
    errores.push('El título debe tener al menos 3 caracteres');
  }

  // Validar descripción
  if (!tarea.descripcion || tarea.descripcion.length < 10) {
    errores.push('La descripción debe tener al menos 10 caracteres');
  }

  // Validar fecha límite
  if (!tarea.fechaLimite) {
    errores.push('La fecha límite es obligatoria');
  }

  // Validar prioridad
  const prioridadesValidas = ['Alta', 'Media', 'Baja'];
  if (!tarea.prioridad || !prioridadesValidas.includes(tarea.prioridad)) {
    errores.push('La prioridad debe ser: Alta, Media o Baja');
  }

  return {
    valido: errores.length === 0,
    errores: errores,
  };
}

// ============================================
// PRUEBA 1: RED (Debe fallar inicialmente)
// ============================================
function prueba1_DebeRechazarTareaIncompleta() {
  console.log('\n🧪 PRUEBA 1: Validar tarea incompleta');

  // ARRANGE: Preparar datos de prueba
  const tareaIncompleta = {
    titulo: 'Ab', // Solo 2 caracteres (debe fallar)
    descripcion: 'Corta', // Solo 5 caracteres (debe fallar)
  };

  // ACT: Ejecutar la función
  const resultado = validarTarea(tareaIncompleta);

  // ASSERT: Verificar el resultado
  console.log('Resultado:', resultado);

  if (!resultado.valido && resultado.errores.length > 0) {
    console.log(
      '✅ PRUEBA PASÓ: La tarea incompleta fue rechazada correctamente'
    );
    return true;
  } else {
    console.log('❌ PRUEBA FALLÓ: Se esperaba que la validación fallara');
    return false;
  }
}

// ============================================
// PRUEBA 2: GREEN (Debe pasar)
// ============================================
function prueba2_DebeAceptarTareaCompleta() {
  console.log('\n🧪 PRUEBA 2: Validar tarea completa');

  // ARRANGE: Preparar datos válidos
  const tareaCompleta = {
    titulo: 'Estudiar Angular 19',
    descripcion: 'Repasar componentes standalone y formularios reactivos',
    fechaLimite: new Date('2026-03-01'),
    prioridad: 'Alta',
    estado: 'Pendiente',
  };

  // ACT: Ejecutar la función
  const resultado = validarTarea(tareaCompleta);

  // ASSERT: Verificar el resultado
  console.log('Resultado:', resultado);

  if (resultado.valido && resultado.errores.length === 0) {
    console.log('✅ PRUEBA PASÓ: La tarea completa fue aceptada');
    return true;
  } else {
    console.log('❌ PRUEBA FALLÓ: Se esperaba que la validación pasara');
    console.log('Errores encontrados:', resultado.errores);
    return false;
  }
}

// ============================================
// PRUEBA 3: REFACTOR (Verificar prioridad)
// ============================================
function prueba3_DebeValidarPrioridad() {
  console.log('\n🧪 PRUEBA 3: Validar prioridad inválida');

  // ARRANGE
  const tareaConPrioridadInvalida = {
    titulo: 'Tarea de prueba',
    descripcion: 'Esta es una descripción válida con más de 10 caracteres',
    fechaLimite: new Date('2026-03-01'),
    prioridad: 'Urgente', // ❌ No es válida
    estado: 'Pendiente',
  };

  // ACT
  const resultado = validarTarea(tareaConPrioridadInvalida);

  // ASSERT
  if (
    !resultado.valido &&
    resultado.errores.some((e) => e.includes('prioridad'))
  ) {
    console.log('✅ PRUEBA PASÓ: Prioridad inválida fue detectada');
    return true;
  } else {
    console.log('❌ PRUEBA FALLÓ: No se detectó la prioridad inválida');
    return false;
  }
}

// ============================================
// EJECUTAR TODAS LAS PRUEBAS
// ============================================
function ejecutarTodasLasPruebas() {
  console.log('╔══════════════════════════════════════════╗');
  console.log('║  PRUEBAS UNITARIAS - TDD (Backend)      ║');
  console.log('╚══════════════════════════════════════════╝');

  const resultados = [
    prueba1_DebeRechazarTareaIncompleta(),
    prueba2_DebeAceptarTareaCompleta(),
    prueba3_DebeValidarPrioridad(),
  ];

  const pasadas = resultados.filter((r) => r === true).length;
  const fallidas = resultados.filter((r) => r === false).length;

  console.log('\n╔══════════════════════════════════════════╗');
  console.log(`║  RESUMEN: ${pasadas}/3 pruebas pasaron        ║`);
  console.log(`║           ${fallidas}/3 pruebas fallaron       ║`);
  console.log('╚══════════════════════════════════════════╝\n');
}

// Ejecutar pruebas si se corre directamente
if (require.main === module) {
  ejecutarTodasLasPruebas();
}

module.exports = { validarTarea };
