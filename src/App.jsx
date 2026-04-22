import {useState} from 'react'
import './App.css';
import TaskItem from './Components/TaskItem';

function App() {
  const[newTask, setNewTask]=useState("");
  const[myTasks,setMyTasks]=useState(["Writing Notes","Reading Books","Attending an event","Editig","Check"])
  const[copletedTasks,setCompletedTasks]=useState([]);
  function handleInput(e){
    let newValue=e.target.value;
    setNewTask(newValue);
  }
  function addTask(){
    setMyTasks(prev=>[...prev,newTask])
    console.log(myTasks);
    setNewTask("")
  }
  function deleteTask(taskName){
    //console.log(taskName)
    //console.log("Before Deleting:",myTasks);
    let afterDeletionTasks=myTasks.filter(x=>x!=taskName)
    //console.log("after Deletion:",afterDeletionTasks);
    setMyTasks(afterDeletionTasks)
    let afterCompletedDeletion=copletedTasks.filter(x=>x!=taskName)
    setCompletedTasks(afterCompletedDeletion);
  }
   function completeTask(taskName){
    //console.log(taskName)
    //console.log("Before Deleting:",myTasks);
    let completedTask=myTasks.filter(x=>x==taskName)
    let afterFiltering=myTasks.filter(x=>x!=taskName)
    setMyTasks(afterFiltering)
    console.log("completed Task:",completedTask[0]);
    setCompletedTasks(prev=>[...prev,completedTask[0]]);
    console.log("completed Tasks:",completedTask)
  }
  return (
    <div className='main-body d-flex justify-content-center align-items-center'>
      <div className='todo-list-mainDiv'>
        <h3>My To Do List</h3>
        <div>
          <div className='todo-task-input-div'>
            <div className="form-floating w-75">
              {/*<input type="text" className="form-control" id="floatingInput" placeholder="Todo Task" onChange={()=>{
                handleInput(e)
              }} value={newTask}/>*/}
              <input type="text" className="form-control" id="floatingInput" placeholder="Todo Task" onChange={handleInput} value={newTask}/>
              <label htmlFor="floatingInput">Todo Task</label>
            </div>
            <button className='btn btn-danger' id='add-button' onClick={()=>{addTask()}}>+</button>
          </div>
          <h6>To be Completed</h6>
          <ul className='task-list'>
            {
              myTasks.map((task,index)=>
                <TaskItem taskName={task} key={index} deleteTask={deleteTask} completeTask={completeTask}/>
              )
            }
          </ul>
           <h6>Completed Tasks</h6>
          <ul className='task-list'>
            {
              copletedTasks.map((task,index)=>
                <TaskItem taskName={task} key={index} deleteTask={deleteTask} completeTask={completeTask}  />
              )
            }
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App

