import CardOne from "../Extra/CardOne"
import Header from "../Extra/Header"
import Tasks from "../Tasklist/Tasks"


const EmployeeDashb = (props) => {

  return (
    <div className=" h-screen bg-stone-800 p-15 text-white">
      
        <Header changeUser ={props.changeUser} data = {props.data}/>
        <CardOne data = {props.data}/>
        <Tasks data = {props.data}/>
    </div>
  )
}

export default EmployeeDashb
