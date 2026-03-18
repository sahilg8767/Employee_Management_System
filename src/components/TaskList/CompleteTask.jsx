import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div>
      <div className='flex-shrink-0 h-full w-[300px] bg-green-400 rounded-xl p-5'>
        <div className='flex justify-between items-center '>
            <h3 className='bg-red-600 px-3 py-1 text-sm rounded'>{data.category}</h3>
            <h4 className='text-sm'>2{data.taskDate}</h4>
        </div>

        <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
        <p className='text-sm mt-2  '>{data.taskDescription}</p>

        <div className='mt-6'>
           <button className='w-full bg-green-600 rounded font-medium py-1 px-2 text-xs'>Completed</button>
        </div>
      </div>  

     
    </div>
  )
}

export default CompleteTask
