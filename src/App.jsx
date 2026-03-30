import React, { useState } from 'react'
import './App.css'
const App = () => {

  const [task, setTask] = useState(["do nothing", "sleep"])
  const [newTask, setNewTask] = useState("")

  const addTask = () => {
    if(task.map((t) => t.toLowerCase()).includes(newTask.toLowerCase())){
      alert("Task Already Exits.....")
    } else if (newTask.trim() !== "") {
      setTask([...task, newTask])
      setNewTask('')
    }
  }
  const deleteTask = (index) => {
    const updatedTask = task.filter((_, i) => i !== index)
    setTask(updatedTask)
  }

  const clearList = () => {
    setTask([])
  }
  return (
    <div className='main-body'>
      <h1 className='heading'>To-Do List</h1>
      <div className='box1'>
      <input type="text" placeholder='add-item' value={newTask} onChange={(e) => setNewTask(e.target.value)} />
      <button onClick={addTask}>Add</button>
      <button onClick={clearList}>Clear List</button>

      <ol>
        {task.map((task, index) => (
          <li key={index}> 
          {task} <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ol>
      </div>
    </div>
  )
}

export default App
