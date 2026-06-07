import AllTask from "../Extra/AllTask"
import Header from "../Extra/Header"
import TaskTwo from "../Extra/TaskTwo"

const Admindashb = (props) => {
  return (
    <div className="  bg-zinc-800 text-white h-full p-7 w-full ">
        <Header changeUser = {props.changeUser}/>
<TaskTwo/>
<AllTask/>
    </div>
  )
}

export default Admindashb
