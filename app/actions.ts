'use server' // 👈 ESTO ES OBLIGATORIO. Marca que estas funciones corren en el servidor.

import dbConnect from '@/lib/dbConnect';
import Task from '@/models/Task';
import { revalidatePath } from 'next/cache';

// Esta función recibe "FormData" automáticamente del formulario HTML
export async function createTask(formData: FormData) {
  await dbConnect();

  // 1. Extraemos los datos del formulario
  const title = formData.get('title');

  // 2. Validación simple
  if (!title || title.toString().trim() === '') {
    return;
  }

  // 3. Guardamos en Mongo (Igual que en MERN)
  await Task.create({ title: title });

  // 4. LA MAGIA: Le decimos a Next.js "Refresca la ruta '/'"
  // Esto hace que la página se actualice sola con el nuevo dato sin F5 manual.
  revalidatePath('/');
}

export async function toggleTask(id: string, completed: boolean) {
  await dbConnect();
  // Buscamos por ID y actualizamos el estado al inverso
  await Task.findByIdAndUpdate(id, { completed: !completed });
  revalidatePath('/'); // Recargamos la pantalla
}

export async function deleteTask(id: string) {
  await dbConnect();
  await Task.findByIdAndDelete(id);
  revalidatePath('/');
}