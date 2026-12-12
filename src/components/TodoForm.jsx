import { useState } from 'react'

const TodoForm = ({ listItems }) => {
	const [task, setTask] = useState("")
	const [taskDescription, setTaskDescription] = useState("")
	const [isTaskEmpty, setIsTaskEmpty] = useState(false)
	const [isTaskDescriptionEmpty, setIsTaskDescriptionEmpty] = useState(false)

	const handleAddTask = () => {
		if (task === "") {
			setIsTaskEmpty(true)
			return
		} else {
			setIsTaskEmpty(false)
		}

		if (taskDescription === "") {
			setIsTaskDescriptionEmpty(true)
			return
		} else {
			setIsTaskDescriptionEmpty(false)
		}
		let tempList = [...listItems];
		let newIndex = tempList.length + 1;
		let newTodoObj = {"id": newIndex,"task":task,"description":taskDescription, "status": "pending"}
		tempList = [...tempList, newTodoObj];
	}

	return (
		<>
			<form className="row g-3 mt-2 needs-validation" noValidate>
				<div className="col-auto">
					<label htmlFor="todo" className="visually-hidden">Password</label>
					<input
						type="text" 
						className={`form-control ${isTaskEmpty === true ? `is-invalid`: ``}`}  
						id="todo" 
						value={task} 
						onChange={(e) => setTask(e.target.value)} 
						placeholder="Enter your task here..."
						required="required"
					/>
				</div>
				<div className="col-auto">
					<label htmlFor="todo" className="visually-hidden">Password</label>
					<input 
						type="text" 
						className={`form-control ${isTaskDescriptionEmpty === true ? `is-invalid`: ``}`}  
						id="todo-description" 
						value={taskDescription} 
						onChange={(e) => setTaskDescription(e.target.value)} 
						placeholder="Enter task description..." 
						required="required"
					/>
				</div>
				<div className="col-auto">
					<button type="button" className="btn btn-primary mb-3" onClick={handleAddTask}>Add Todo</button>
				</div>
			</form>
			<hr />
		</>
  )
}

export default TodoForm
