import React, { useState } from 'react'
import './Todo.css'

function Todo() {
  // PART 4: State for tasks
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React", completed: true },
    { id: 2, text: "Build a single page react App", completed: false },
    { id: 3, text: "Complete the Assignment", completed: false }
  ])

  // PART 5: State for input field
  const [newTask, setNewTask] = useState("")
  const [editId, setEditId] = useState(null)

  // PART 6: Function 1 - handleChange
  const handleChange = (event) => {
    setNewTask(event.target.value)
  }

  // PART 6: Function 2 - handleAdd
  const handleAdd = () => {
    if (newTask.trim() === "") return

    if (editId) {
      // Update existing task
      setTasks(tasks.map(task => 
        task.id === editId ? { ...task, text: newTask } : task
      ))
      setEditId(null)
    } else {
      // Add new task
      const newTaskObj = {
        id: Date.now(), // unique id
        text: newTask,
        completed: false
      }
      setTasks([...tasks, newTaskObj])
    }
    setNewTask("") // Clear input
  }

  // PART 6: Function 3 - handleCheck
  const handleCheck = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // PART 6: Function 4 - handleDelete
  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Bonus: Handle Edit
  const handleEdit = (id, text) => {
    setNewTask(text)
    setEditId(id)
  }

  // PART 7: UI Structure
  return (
    <div className="todo-container">
      <h1>To-Do List</h1>
      
      {/* Input Field + Add Button */}
      <div className="input-section">
        <input 
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={handleChange}
        />
        <button onClick={handleAdd}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* Task List using .map() */}
      <div className="task-list">
        {tasks.map((task) => (
          <div key={task.id} className="task-item">
            {/* 1. Checkbox */}
            <input 
              type="checkbox"
              checked={task.completed}
              onChange={() => handleCheck(task.id)}
            />
            
            {/* 2. Task Text - Conditional Rendering with ternary */}
            <span 
              className={task.completed ? "check" : ""}
              onClick={() => handleEdit(task.id, task.text)}
            >
              {task.text}
            </span>

            {/* 3. Delete Button - Passing Parameters to Event Handlers */}
            <button 
              className="delete-btn"
              onClick={() => handleDelete(task.id)}
            >
              Delete
            </button>
          </div>
        ))}

        {/* Conditional Rendering using && */}
        {tasks.length === 0 && <p>No tasks yet. Add one!</p>}
      </div>
    </div>
  )
}

export default Todo