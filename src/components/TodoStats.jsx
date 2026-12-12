import React, { useState, useEffect } from 'react'

const TodoStats = ({ listItems }) => {
  const [countAll, setCountAll] = useState(listItems.length)
  const [countCompleted, setCountCompleted] = useState(0)
  const [countPending, setCountPending] = useState(0)

  useEffect(() => {
    let completedTasksCount = listItems.filter(item => item.status === "completed").length;
    let pendingTasksCount = listItems.filter(item => item.status === "pending").length
    setCountCompleted(completedTasksCount);
    setCountPending(pendingTasksCount);
  },[])

  return (
    <div className='row g-3'>
			<div>
      	<span>Total: {countAll}</span> | <span>Completed: {countCompleted}</span> | <span>Pending: {countPending}</span>
			</div>
			<hr />
    </div>
  )
}

export default TodoStats
