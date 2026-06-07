// import { useState } from "react"

// const Login = ({loginHandler}) => {


//     const [email, setEmail] = useState('')
//     const [password, setPassword] = useState('')

//     const submitHandler =(e)=>{
//         e.preventDefault()
//        loginHandler(email,password)
        
  
// setEmail('')
//     setPassword('')

//     }
//   return (
//     <div className=" text-white bg-slate-700 flex justify-center items-center h-screen w-screen">
//       <div>
//         <form onSubmit={(e)=>{
//             submitHandler(e)
//         }} className=" flex flex-col border-2  border-pink-950  p-10 rounded-xl gap-2.5 ">
//   <input value={email}
//   onChange={(e)=>{
//     setEmail(e.target.value)
//   }}
//   className="  placeholder: text-gray-100 border-black border-2 rounded px-5 py-3 bg-transparent" type="email" placeholder=" Enter Your Email" id="" />
//               <input value={password}
//   onChange={(e)=>{
//     setPassword(e.target.value)
//   }} className="   bg-transparent border-black border-2 rounded px-5 py-3 placeholder: text-gray-100 " type="password" placeholder=" Enter Your Password" id="" />
//  <button 
//  className=" bg-pink-950 text-xl text-white p-2 border-2 border-black rounded-2xl active:scale-95 "> 
//  Log in 
//  </button> 
//         </form>
       
//       </div>
//     </div>
//   ) 
// }

// export default Login


import { useState } from "react";
import { FaUserShield } from "react-icons/fa";

const Login = ({ loginHandler }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    loginHandler(email, password);

    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-pink-700 px-4">

      <div className="w-full max-w-md backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">

        <div className="flex justify-center mb-4">
          <FaUserShield className="text-6xl text-pink-400" />
        </div>

        <h1 className="text-4xl font-bold text-center text-white">
          Employee Management
        </h1>

        <p className="text-center text-gray-300 mt-2 mb-8">
          Welcome Back 👋
        </p>

        <form onSubmit={submitHandler}>

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className=" w-full mb-4 px-4 py-3 rounded-xl bg-white/20 border
            border-white/20 text-white placeholder-gray-300 outline-none focus:border-pink-400
            "type="email" placeholder="Enter Email " />
 <input
   value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
            w-full  mb-6 px-4 py-3  rounded-xl  bg-white/20 border border-white/20 text-white placeholder-gray-300 outline-none focus:border-pink-400
            "type="password" placeholder="Enter Password" />

          <button
            className="
            w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:scale-105 transition-all duration-300 active:scale-95 " >
            Login
          </button>

        </form>

       <p className="text-center text-pink-200 mt-6 italic">
  Empowering teams through smart management.
</p>

        <p className="text-center text-gray-400 mt-6 text-xs">
          Employee Management System © 2026
        </p>

      </div>
    </div>
  );
};

export default Login
