import { useContext, useEffect, useState } from "react"
import Login from "./assets/components/Auth/Login"
import Admindashb from './assets/components/dashboard/Admindashb'
import EmployeeDashb  from './assets/components/dashboard/EmployeeDashb'
import { AuthContext } from "./context/AuthControl"


const App = () => {

  const [user, setUser] = useState(null)
  const [loggedUserData, setloggedUserData] = useState(null)
const [userData,SetUserData] = useContext(AuthContext)

  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser')
    
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setloggedUserData (userData.data)
    }

  },[])

const loginHandler = (email, password) => {
  if (email == 'admin@me.com' && password == '123') {
    setUser('admin') 
    localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
  }

 else if(userData)
{
   const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee){
 setUser('employee')
setloggedUserData(employee)
 localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee',data:employee }))
 }
}

 else {
      alert("Invalid Credentials")
    }
  }

  return (
  <>
    {!user && <Login loginHandler={loginHandler} />}

    {user == 'admin' ? <Admindashb changeUser= {setUser} /> : ( user == 'employee' ? <EmployeeDashb changeUser= {setUser} data={loggedUserData} /> : null)}

  </>
)
}

export default App
