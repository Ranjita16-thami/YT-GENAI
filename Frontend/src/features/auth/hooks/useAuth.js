import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login,register,logout,getMe } from "../services/auth.api";

export const useAuth = () => {

    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading} = context




    const handleLogin = async ({email,password}) => {//login handle garerako xam
    setLoading(true)
    try{
        const data = await login({email,password})
        setUser(data.user)//apilai response garxam ani teha ko user lai set garxam
    } catch (err) {

    }finally{
        setLoading(false)
    }
    
}

const handleRegister = async ({username,email,password}) => {
    setLoading(true)
    try{
        const data = await register({username,email,password})
    setUser(data.user)
    } catch (err) {

    }finally{        
        
    setLoading(false)
}
    }

const handleLogout = async () => {
    setLoading(true)
    try{
        const data = await logoout()
    setUser(null)
    } catch (err) {
    }finally{
    setLoading(false)
    }


        useEffect(()=>{
    const getAndSetUser = async()=>{
        const data = await getMe()
        setUser(data.user)
        setLoading(false)
    }
    getAndSetUser()
},[])  
    
}
return {user,loading,handleLogin,handleRegister,handleLogout}
}