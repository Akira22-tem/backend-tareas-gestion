// ============================================
// SERVIDOR EXPRESS - GESTIÓN DE TAREAS
// ============================================
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// ============================================
// MIDDLEWARES
// ============================================
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ============================================
// CONEXIÓN A MONGODB
// ============================================
const MONGODB_URI = 'mongodb://localhost:27017/gestion_tareas';

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('✅ Conectado exitosamente a MongoDB');
    console.log('📊 Base de datos: gestion_tareas');
  })
  .catch((error) => {
    console.error('❌ Error al conectar con MongoDB:', error);
  });

// ============================================
// MODELO DE DATOS - TAREA
// ============================================
const tareaSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true,
    trim: true,
  },
  descripcion: {
    type: String,
    required: true,
    trim: true,
  },
  fechaLimite: {
    type: Date,
    required: true,
  },
  prioridad: {
    type: String,
    enum: ['Alta', 'Media', 'Baja'],
    required: true,
  },
  estado: {
    type: String,
    enum: ['Pendiente', 'En Progreso', 'Completada'],
    default: 'Pendiente',
  },
  fechaCreacion: {
    type: Date,
    default: Date.now,
  },
});

const Tarea = mongoose.model('Tarea', tareaSchema);

// ============================================
// ENDPOINTS REST
// ============================================

// Endpoint raíz
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de Gestión de Tareas funcionando correctamente',
    version: '1.0.0',
    endpoints: [
      'POST /api/tareas - Registrar nueva tarea',
      'GET /api/tareas - Obtener todas las tareas',
      'GET /api/tareas/:id - Obtener tarea por ID',
      'PUT /api/tareas/:id - Actualizar tarea',
      'DELETE /api/tareas/:id - Eliminar tarea',
    ],
  });
});

// POST - Registrar nueva tarea
app.post('/api/tareas', async (req, res) => {
  try {
    console.log('📥 Recibiendo nueva tarea:', req.body);

    const { titulo, descripcion, fechaLimite, prioridad, estado } = req.body;

    if (!titulo || !descripcion || !fechaLimite || !prioridad) {
      return res.status(400).json({
        error: 'Faltan campos obligatorios',
        camposRequeridos: ['titulo', 'descripcion', 'fechaLimite', 'prioridad'],
      });
    }

    const nuevaTarea = new Tarea({
      titulo,
      descripcion,
      fechaLimite,
      prioridad,
      estado: estado || 'Pendiente',
    });

    const tareaGuardada = await nuevaTarea.save();

    console.log('✅ Tarea guardada exitosamente:', tareaGuardada._id);

    res.status(201).json({
      mensaje: 'Tarea registrada exitosamente',
      tarea: tareaGuardada,
    });
  } catch (error) {
    console.error('❌ Error al registrar tarea:', error);
    res.status(500).json({
      error: 'Error al registrar la tarea',
      detalle: error.message,
    });
  }
});

// GET - Obtener todas las tareas
app.get('/api/tareas', async (req, res) => {
  try {
    console.log('📋 Consultando todas las tareas...');

    const tareas = await Tarea.find().sort({ fechaCreacion: -1 });

    console.log(`✅ Se encontraron ${tareas.length} tareas`);

    res.status(200).json({
      total: tareas.length,
      tareas: tareas,
    });
  } catch (error) {
    console.error('❌ Error al consultar tareas:', error);
    res.status(500).json({
      error: 'Error al consultar las tareas',
      detalle: error.message,
    });
  }
});

// GET - Obtener tarea por ID
app.get('/api/tareas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`🔍 Buscando tarea con ID: ${id}`);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: 'ID de tarea inválido',
      });
    }

    const tarea = await Tarea.findById(id);

    if (!tarea) {
      return res.status(404).json({
        error: 'Tarea no encontrada',
      });
    }

    console.log('✅ Tarea encontrada:', tarea.titulo);

    res.status(200).json({
      tarea: tarea,
    });
  } catch (error) {
    console.error('❌ Error al buscar tarea:', error);
    res.status(500).json({
      error: 'Error al buscar la tarea',
      detalle: error.message,
    });
  }
});

// PUT - Actualizar tarea
app.put('/api/tareas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`✏️ Actualizando tarea con ID: ${id}`);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: 'ID de tarea inválido',
      });
    }

    const tareaActualizada = await Tarea.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!tareaActualizada) {
      return res.status(404).json({
        error: 'Tarea no encontrada',
      });
    }

    console.log('✅ Tarea actualizada:', tareaActualizada.titulo);

    res.status(200).json({
      mensaje: 'Tarea actualizada exitosamente',
      tarea: tareaActualizada,
    });
  } catch (error) {
    console.error('❌ Error al actualizar tarea:', error);
    res.status(500).json({
      error: 'Error al actualizar la tarea',
      detalle: error.message,
    });
  }
});

// DELETE - Eliminar tarea
app.delete('/api/tareas/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`🗑️ Eliminando tarea con ID: ${id}`);

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        error: 'ID de tarea inválido',
      });
    }

    const tareaEliminada = await Tarea.findByIdAndDelete(id);

    if (!tareaEliminada) {
      return res.status(404).json({
        error: 'Tarea no encontrada',
      });
    }

    console.log('✅ Tarea eliminada:', tareaEliminada.titulo);

    res.status(200).json({
      mensaje: 'Tarea eliminada exitosamente',
      tarea: tareaEliminada,
    });
  } catch (error) {
    console.error('❌ Error al eliminar tarea:', error);
    res.status(500).json({
      error: 'Error al eliminar la tarea',
      detalle: error.message,
    });
  }
});

// ============================================
// INICIAR SERVIDOR
// ============================================
app.listen(PORT, () => {
  console.log('');
  console.log('🚀 ========================================');
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log('🚀 ========================================');
  console.log('');
});

process.on('SIGINT', async () => {
  console.log('\n🛑 Cerrando servidor...');
  await mongoose.connection.close();
  console.log('✅ Conexión a MongoDB cerrada');
  process.exit(0);
});
