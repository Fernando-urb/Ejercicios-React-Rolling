import React from 'react'

export const ListaTarea = () => {
  return (
      <div>
          <form id="form-tareas"
                                    className="flex flex-col items-center gap-2 mb-3  mx-auto">
                                    <input type="text" id="nueva-tarea" placeholder="Agreagar tu Nueva Tarea"
                                        className="w-full bg-amber-50 rounded p-2 text-center text-sm" />
                                    <button id="btnEnviar"
                                        className="py-1.5 px-3 text-xs font-medium rounded-lg border border-transparent bg-sky-600 text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 w-full ">
                                        Agregar Tarea
                                    </button>
                                </form>
                                <ul id="listaTareas">
                                    <li className='flex w-full'>Tarea agregada <button  className="py-1.5 px-3 text-xs font-medium rounded-lg border border-transparent bg-sky-600 text-white hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 w-full ">Eliminar Tarea</button></li>
                                </ul>
      </div>

  )
}
