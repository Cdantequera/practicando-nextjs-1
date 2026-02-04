import mongoose from 'mongoose';

const TaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'El título es obligatorio'],
    trim: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true, // Esto añade createdAt y updatedAt automáticamente
});

// Este condicional es vital en Next.js porque el servidor se reinicia constantemente
// Si el modelo ya existe, lo usa. Si no, lo crea.
export default mongoose.models.Task || mongoose.model('Task', TaskSchema);