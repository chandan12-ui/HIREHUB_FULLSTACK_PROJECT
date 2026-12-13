import { setAllJobs } from '@/redux/jobSlice.js'
import { JOB_API_ENDPOINT } from '@/utils/constant'
import axios from 'axios'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const useGetAllJobs = () => {
    const dispatch=useDispatch();
  useEffect(()=>{
    const fetchAllJobs=async()=>{
        try {
            const res= await axios.get(`${JOB_API_ENDPOINT}/getAllJobs`,{withCredentials:true});
            if(res.data.success){
                dispatch(setAllJobs(res.data.jobs))
            }
        } catch (error) {
            console.log(error)
        }
    }
    fetchAllJobs();
  },[])
}

export default useGetAllJobs;