import { useState } from 'react'

const TodoFIlter = ({ listItems }) => {
	const[searchStr, setSearchStr] = useState('')
  return (
    <div className='row g-3'>
			<div>
				<span>Filter: </span>
				<span>
					<input 
						type='radio' 
						className='ml-2' 
						name='filter' /> All
				</span> 
				<span>
					<input 
						type='radio' 
						className='ml-2' 
						name='filter' /> Completed
				</span> 
				<span>
					<input 
						type='radio' 
						className='ml-2' 
						name='filter' /> Pending
				</span>
			</div>
			<div className="d-flex align-items-center gap-2">
				<label className="mb-0 text-nowrap">Search:</label>
				<input 
					type="text" 
					className="form-control w-25" 
					value={searchStr} 
					onChange={(e) => setSearchStr(e.target.value)} 
					placeholder="Search Todo..." 
				/>
			</div>
			<hr />
    </div>
  )
}

export default TodoFIlter
