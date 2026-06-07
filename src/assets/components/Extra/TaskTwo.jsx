import {useContext, useState } from "react"
import { AuthContext } from "../../../context/AuthControl"
const TaskTwo = () =>
   {
 const [userData, setUserData] = useContext(AuthContext)
    
  const [taskTitle, settaskTitle] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [taskAsign, setTaskAsign] = useState('')
  const [catagory, setCatagory] = useState('')
  const [description, setDescription] = useState('')

const [newTask, setNewTask] = useState({})

  const submitHandler = (e) =>{
e.preventDefault()

setNewTask({taskTitle,taskDate,catagory,description, active : false,newTask:true, failed: false, completed: false})
        const data = userData 

         data.forEach(function (elem) {
            if (taskAsign == elem.firstName) {
                elem.tasks.push(newTask)
                elem.taskCounts.newTask = elem.taskCounts.newTask + 1
            }
        })
        
  setUserData(data)
 console.log(data);

settaskTitle('')
setTaskAsign('')
setTaskDate('')
setCatagory('')
setDescription('')

  }
  return (
    <div>
    
      <div className=" mt-5 rounded  p-5"> 
    <form onSubmit={(e)=>{
       submitHandler(e)
    }
    } className=" border-2 border-green-700 bg-neutral-700 flex justify-between p-10 items-start flex-wrap">

      <div className="w-1/2 text-white" >

<div>
   <h3 className=" mb-0.5 "> Task Title</h3>
        <input value={taskTitle}
        onChange={(e)=>{
          settaskTitle(e.target.value)
        }}
        className=" border-[1px] rounded mb-4 border-b-gray-400 w-4/5 py-1 px-2 bg-transparent outline-none" type="text" placeholder=" Make a Eye catching UI design." id="" />
         </div>

      <div> 
        <h3 className=" mb-0.5 " >Date</h3>
<input value={taskDate}
onChange={(e)=>{
setTaskDate(e.target.value)
}}
 className=" border-[1px] rounded mb-4 border-b-gray-400 w-4/5 py-1 px-2 bg-transparent outline-none" type="date" name="" id="" />
</div>

<div>
<h3 className=" mb-0.5 " > Asigned To</h3>
<input value={taskAsign}
onChange={(e)=>{
  setTaskAsign(e.target.value)
}
}
 className=" border-[1px] rounded mb-4 border-b-gray-400 w-4/5 py-1 px-2 bg-transparent outline-none" type="text" placeholder=" Name of Employe" name="" id="" />
</div>

<div>
  <h3 className=" mb-0.5 "> Catagory</h3>
<input value={catagory}
onChange={(e)=>{
  setCatagory(e.target.value)
}}
 className=" border-[1px] rounded mb-4 border-b-gray-400 w-4/5 py-1 px-2 bg-transparent outline-none" type="text" placeholder=" Designed, Dev, Etc" name="" id="" />
</div>
      </div>

  <div className=" w-2/5" >
    <h3 className=" mb-0.5" > Description</h3>
        <textarea value={description}
        onChange={(e)=>{
          setDescription(e.target.value)
        }}
         className="w-full h-44 py-1 px-2 bg-transparent outline-none border-[1px] rounded mb-4 border-b-gray-400" placeholder=" Detailed Description Of task max (500 words.)"  name="" id=""></textarea>
        <button className=" mt-4 w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-all duration-300 active:scale-95
">Create Task</button>
</div>
       
    </form>
</div>
    </div>
  )
}
export default TaskTwo
