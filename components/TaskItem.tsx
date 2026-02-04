'use client' // 👈 OBLIGATORIO para usar onClick

import { toggleTask, deleteTask } from "@/app/actions";

// Definimos la "forma" de los datos que recibimos
interface TaskProps {
  task: {
    _id: string;
    title: string;
    completed: boolean;
  }
}

export default function TaskItem({ task }: TaskProps) {
  return (
    <li className="flex justify-between items-center bg-gray-100 p-3 rounded shadow-sm mb-2 text-black">
      
      {/* Parte izquierda: Texto y Click para completar */}
      <div 
        onClick={() => toggleTask(task._id, task.completed)}
        className="flex items-center gap-2 cursor-pointer flex-1"
      >
        <span className={task.completed ? "line-through text-gray-400" : ""}>
          {task.title}
        </span>
        {task.completed && <span className="text-green-600 text-sm">✓ Listo</span>}
      </div>

      {/* Parte derecha: Botón Borrar */}
      <button
        onClick={() => deleteTask(task._id)}
        className="text-red-500 hover:text-red-700 font-bold px-2"
      >
        X
      </button>
    </li>
  );
}