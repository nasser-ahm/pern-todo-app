import { useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "./api.js";

function App() {
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editTodo, setEdittodo] = useState(null);
  const [editedtext, setEditedtext] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  async function postTodo(e) {
    e.preventDefault();
   if (description.trim().length === 0) {
  return setError("There is no description");
}
    try {
       await axios.post(
        `${API_URL}/todos`,
        {
          description,
          completed: false
        }
      );

      
      setDescription("");
      getTodos();

    } catch (err) {
     console.log('err front end')
     setError('error adding todo!')
    }
  }

 async function getTodos() {
  try {
    console.log("API_URL =", API_URL);

    const response = await axios.get(`${API_URL}/todos`);

    console.log("DATA =", response.data);

    setTodos(response.data);
  } catch (error) {
    console.log(error);
    setError(error.message);
  } finally {
    setLoading(false);
  }
}

async function edittodo(id) {
  try {
    await axios.put(` ${API_URL}/todos/${id}`, {
      description: editedtext,
      completed: false
    });

    setEdittodo(null);
    setEditedtext("");
    getTodos();

  } catch (err) {
    console.error(err.response?.data || err.message);
    setError('error todo has been not updated')
  }
}

async function deletetodo(id) {
  try {
    const response = await axios.delete(
      `${API_URL}/todos/${id}`
    );

    console.log(response.data);
    await getTodos();

  } catch (err) {
    console.error(err);
    setError("could not delete todo !!")
  }
}

async function togglecompleted(todo) {
  await axios.put(`${API_URL}/todos/${todo.todo_id}`,
  {
    description : todo.description,
    completed : !todo.completed
  });
  await getTodos();
}
useEffect(() => {
  getTodos();
}, []);

  return (
    <div className="max-w-full h-screen flex justify-center items-center bg-slate-900">
      <div className="px-4 flex flex-col max-w-[900px] bg-white p-4 rounded-xl overflow-hidden">
        <h1 className="font-bold  text-black mb-6 text-[40px]">Pern Todo App</h1>
        <p className="text-red-700 font-bold">{error}</p>
        <form onSubmit={postTodo} className="flex justify-between gap-4 mb-6 border px-3 py-2 rounded-xl">
          <input
            type="text"
            className="outline-none flex-1 rounded-xl bg-gray-100 border-none p-2 "
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter a task..."
          />

          <button
            type="submit"
            className="bg-blue-400 px-4 py-2 cursor-pointer hover:bg-blue-700 duration-300 rounded-xl font-medium"
          >
            Add task
          </button>
        </form>

       {loading ? (
       <p className="font-bold text-xl">Loading...</p>) 
       : (todos.map((todo) => (
        <div className="" key={todo.todo_id}>
        {editTodo === todo.todo_id ? (
                <div className="flex justify-between mb-3">
                  <input value={editedtext} onChange={(e) => {setEditedtext(e.target.value)}} className="font-bold p-2 border rounded-xl"></input>
                        <button
                  onClick={() => edittodo(todo.todo_id)}
                  className="bg-green-200 px-3 py-2 rounded-xl cursor-pointer font-medium"
                        >
                          Save
                          </button>
                  </div>
        ) 
        : 
        <div className="flex gap-4  items-center mb-3" key={todo.todo_id}>
            <div
            className={`h-6 w-6 rounded-full border-2 cursor-pointer ${
              todo.completed ? "bg-green-400" : "bg-white"}`} onClick={() => togglecompleted(todo)}></div>
          <h3 className="flex-1 font-bold overflow-hidden">{todo.description}</h3>
          <div className="flex gap-2 ">
            <button className="px-3 py-2 bg-green-200 font-bold rounded-xl border-none cursor-pointer hover:bg-green-700 duration-300" onClick={(e) => {
              setEdittodo(todo.todo_id),
              setEditedtext(todo.description)}}>edit</button>
            <button className="px-3 py-2 bg-red-300 font-bold rounded-xl border-none cursor-pointer hover:bg-red-700 duration-300" onClick={() => {deletetodo(todo.todo_id)}}>Delete</button>
          </div>
          </div> 
    }
       </div> 
        
               ))
       )}
        </div>
      </div>
  )
}

export default App;
