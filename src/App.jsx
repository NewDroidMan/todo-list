import { useState } from 'react'
import './App.css'
import TodoFIlter from './components/TodoFIlter'
import TodoForm from './components/TodoForm'
import TodoStats from './components/TodoStats'

function App() {
  const [todoList, setTodoList] = useState([{id: 1, task: "Study DSA", description: "Study DSA concepts", status:"completed"},{id: 2, task: "Excerise", description: "Go to gym and excerise", status:"pending"},{id: 3, task: "Office", description: "Do office work", status:"pending"},{id: 4, task: "Devops", description: "Work on devops concept", status:"pending"},{id: 5, task: "Medidate", description: "Do Medidatation", status:"completed"}])

  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <span className="navbar-text">
          Todo Application
        </span>
      </nav>
      <div className="container">

        <TodoForm listItems={todoList} />
        <TodoStats listItems={todoList} />
        <TodoFIlter listItems={todoList} />
      </div>
    </>
  )
}

export default App
