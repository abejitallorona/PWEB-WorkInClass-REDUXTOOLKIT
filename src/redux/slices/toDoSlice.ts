//Un slice es un mini contexto, es una parte pequeña que forma el estado global. El estado global es el total de los slices.
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Tipo para definir una tarea
export type Task = {
  id: number;
  title: string;
  description: string; // Agregamos descripción
};

type InitialState = {
  tasks: Task[];
};

//Estado inicial
const initialState: InitialState = {
  tasks: [],
};

// 1. Darle un nombre al slice
// 2. Pasar el estado inicial
// 3. Crear el reducer con las actions
export const toDoSlice = createSlice({
  name: "toDo",
  initialState,
  //Reducer contiene las actiones para determinar que es lo que cambia del estado inicial
  reducers: {
    //Action para guardar una nueva tarea
    saveTasks: (state, action: PayloadAction<Task>) => {
      state.tasks = [...state.tasks, action.payload];
    },

    //Action para editar una tarea existente
    editTask: (state, action: PayloadAction<Task>) => {
      // Encuentra la tarea por su id y actualiza sus valores
      const index = state.tasks.findIndex(
        (task) => task.id === action.payload.id
      );
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },

    //Action para eliminar una tarea
    deleteTask: (state, action: PayloadAction<number>) => {
      // Filtra las tareas y mantiene todas excepto la que tiene el id enviado
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
  },
});

//Destructurar las actions para exportarlas de manera individual
export const { saveTasks, editTask, deleteTask } = toDoSlice.actions;

//Exportar el reducer del slice
export default toDoSlice.reducer;