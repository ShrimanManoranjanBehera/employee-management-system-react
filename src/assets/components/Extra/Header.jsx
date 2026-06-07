
const Header = (props) => {
 const logoutUser = ()=>{

  localStorage.setItem('loggedUser','')
  props.changeUser('')
  // window.location.reload()
 }
  return (
    <div className=" flex items-start justify-between p-5">
      <h1 className=" text-2xl "> Hello, <br /> <span className=" text-3xl">{props.data?.firstName} 🖐️
</span></h1>
      <button  onClick={logoutUser} className=" bg-rose-600 text-xl text-white px-5 py-3 font-medium active:scale-95 rounded"> Log out</button>
    </div>
  )
}

export default Header
