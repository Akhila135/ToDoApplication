import React from "react";

export default function TaskItem({taskName,deleteTask,completeTask}){
    return(
        <>
           <li className='task d-flex justify-content-between border border1 border-dark'>
              {taskName}
              <div className='task-buttons w-50 border border2 border-danger d-flex
              justify-content-end'>
                <button className='btn btn-sm btn-success' onClick={()=>{completeTask(taskName)}}>
                    Complete</button>
                <button className='btn btn-sm btn-danger' onClick={()=>{deleteTask(taskName)}}>
                    Delete</button>
              </div>
            </li>
        </>

    );

}
