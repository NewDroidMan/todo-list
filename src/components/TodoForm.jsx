import React from 'react'

const TodoForm = () => {
  return (
    // <div className='container'>
		<>
			<form className="row g-3 mt-2">
				<div className="col-auto">
					<label htmlFor="todo" className="visually-hidden">Password</label>
					<input type="text" className="form-control" id="todo" placeholder="Enter your task here..." />
				</div>
				<div className="col-auto">
					<button type="button" className="btn btn-primary mb-3">Add Todo</button>
				</div>
			</form>
			<hr />
		</>
    // </div>
  )
}

export default TodoForm
