import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import AuthControl from './context/AuthControl'
// import { BrowserRouter } from 'react-router-dom'
ReactDOM.createRoot(document.getElementById('root')).render(
  // <BrowserRouter>
  // </BrowserRouter>
 
  
    <AuthControl> <App/></AuthControl>
)