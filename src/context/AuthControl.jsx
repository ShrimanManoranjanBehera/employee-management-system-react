import {getLocalStorage,setLocalStorage} from '../utils/Localstorage'

import  { createContext, useEffect, useState } from 'react'


export const AuthContext = createContext()

const AuthControl = ({ children }) => {
    // localStorage.clear()

    const [userData, setUserData] = useState(null)

    useEffect(() => {
        setLocalStorage()
        const {employees} = getLocalStorage()
        setUserData(employees)
    }, [])
    
    

    return (
        <div>
            <AuthContext.Provider value={[userData,setUserData]}>
                {children}
            </AuthContext.Provider>
        </div>
    )
}

export default AuthControl