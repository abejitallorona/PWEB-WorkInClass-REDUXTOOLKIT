import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import { saveTasks, editTask, deleteTask, type Task } from "../redux/slices/toDoSlice";
import { useState } from "react";

const ToDo = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Traer las tareas del slice de toDo
  const tasks = useSelector((state: RootState) => state.toDo.tasks);

  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); 

    // Validar que los campos no estén vacíos
    if (!title.trim() || !description.trim()) {
      alert("Por favor completa todos los campos");
      return;
    }

    if (isEditing && editingId !== null) {
      // Si estamos editando, disparamos la acción editTask
      const updatedTask: Task = {
        id: editingId,
        title: title,
        description: description,
      };
      dispatch(editTask(updatedTask));
      
      // Reseteamos el estado de edición
      setIsEditing(false);
      setEditingId(null);
    } else {
      // Si estamos creando una nueva tarea, disparamos saveTasks
      const newTask: Task = {
        id: Date.now(), // Generamos un id único usando el timestamp :D
        title: title,
        description: description,
      };
      dispatch(saveTasks(newTask));
    }

    // se limpian los inputs después de guardar :p
    setTitle("");
    setDescription("");
  };

  
  const handleEdit = (task: Task) => {
    // Llenamos los inputs con los datos de la tarea a editar
    setTitle(task.title);
    setDescription(task.description);
    setIsEditing(true);
    setEditingId(task.id);
  };


  const handleCancelEdit = () => {
    setTitle("");
    setDescription("");
    setIsEditing(false);
    setEditingId(null);
  };


  const handleDelete = (id: number) => {
    // Confirmamos antes de eliminar
    if (window.confirm("¿Estás seguro de eliminar esta tarea?")) {
      dispatch(deleteTask(id));
    }
  };

  return (
    <div>
      <h1>Lista de Tareas</h1>

   
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Título de la tarea"
            value={title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setTitle(e.target.value)
            }
          />
        </div>
        
        <div>
          <textarea
            placeholder="Descripción de la tarea"
            value={description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setDescription(e.target.value)
            }
            rows={3}
          />
        </div>

        <div>
          <button type="submit">
            {isEditing ? "Actualizar Tarea" : "Agregar Tarea"}
          </button>
          
         
          {isEditing && (
            <button type="button" onClick={handleCancelEdit}>
              Cancelar
            </button>
          )}
        </div>
      </form>

   
      <div>
        <h2>Mis Tareitas ({tasks.length})</h2>
        
        {tasks.length === 0 ? (
          <p>No hay tareas. ¡Agrega una! :P</p>
        ) : (
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                  <div>
                  
                    <button onClick={() => handleEdit(task)}>
                      Editar
                    </button>
                    
                    
                    <button onClick={() => handleDelete(task.id)}>
                      Eliminar
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ToDo;