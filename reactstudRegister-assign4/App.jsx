import React, { useState } from 'react'
import RegistrationForm from './Registrationform'
import Todo from './Todo'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('registration')

  return (
    <div className="app">
      <div className="tabs">
        <button 
          className={activeTab === 'registration'? 'active' : ''}
          onClick={() => setActiveTab('registration')}
        >
          Assignment 1: Student Registration
        </button>
        <button 
          className={activeTab === 'todo'? 'active' : ''}
          onClick={() => setActiveTab('todo')}
        >
          Assignment 2: To-Do with Edit
        </button>
      </div>

      <div className="content">
        {activeTab === 'registration'? <RegistrationForm /> : <Todo />}
      </div>
    </div>
  )
}

export default App