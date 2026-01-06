// import React from 'react'
 
// const App = () => {
//   return (
//     <div className='bg-red-500 flex justify-center'>
//       <h1 className="text-3xl font-bold underline">hello world`</h1>
//     </div>
//   )
// }
 
// export default App



import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Landing from "./pages/Landing";
import Tasks from "./pages/Tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks"));
    if (stored && Array.isArray(stored)) {
      setTasks(stored);
    }
    setHasLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!hasLoaded) return;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, hasLoaded]);

  // Add task (sticky OR work)
  const addTask = ({
    description,
    dueDate,
    priority,
    status,
    type,
    column,
  }) => {
    if (!description.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        description,
        dueDate,
        priority,
        status,
        type,     // "sticky" | "work"
        column,   // used only for sticky wall
      },
    ]);
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Update task
  const updateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      )
    );
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/tasks"
          element={
            <Tasks
              tasks={tasks}
              addTask={addTask}
              deleteTask={deleteTask}
              updateTask={updateTask}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
