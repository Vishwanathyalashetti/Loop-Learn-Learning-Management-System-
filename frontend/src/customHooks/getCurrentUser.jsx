import { useEffect } from "react"
import { serverUrl } from "../App.jsx"
import axios from "axios"
import { useDispatch, useSelector } from "react-redux"
import { setUserData } from "../redux/userSlice.js"

const getCurrentUser = ()=>{
    let dispatch = useDispatch()
                                                        
    useEffect(()=>{
        const fetchUser = async () => {
            try {
                let result = await axios.get(serverUrl+"/api/user/currentuser" , {withCredentials:true})
                dispatch(setUserData(result.data))

            } catch (error) {
                console.log(error)
                dispatch(setUserData(null))
            }
        }
        fetchUser()
    },[])
}

export default getCurrentUser