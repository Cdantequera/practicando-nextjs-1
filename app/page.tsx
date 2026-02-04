/* eslint-disable @typescript-eslint/no-explicit-any */
import dbConnect from '@/lib/dbConnect';
import Task from '@/models/Task';
import { createTask } from './actions';
import TaskItem from '@/components/TaskItem'; // Importamos el componente cliente

export default async function HomePage() {
  await dbConnect();
  // El .lean() a veces devuelve el _id como objeto, lo convertimos a string para evitar líos
  const tasks = await Task.find({}).sort({ createdAt: -1 }).lean();

  return (
    <main className="max-w-md mx-auto p-10">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-600">
        NextTask
      </h1>

      <form action={createTask} className="flex gap-2 mb-8">
        <input
          type="text"
          name="title"
          placeholder="Nueva tarea..."
          className="border border-gray-300 p-2 rounded w-full text-white"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Agregar
        </button>
      </form>

      <ul className="space-y-3">
        {tasks.map((task: any) => (
          // Pasamos el objeto task completo como prop, convirtiendo el _id a string por seguridad
          <TaskItem 
            key={task._id} 
            task={{...task, _id: task._id.toString()}} 
          />
        ))}

        {tasks.length === 0 && (
          <p className="text-center text-gray-500">No hay tareas aún.</p>
        )}
      </ul>
    </main>
  );
}