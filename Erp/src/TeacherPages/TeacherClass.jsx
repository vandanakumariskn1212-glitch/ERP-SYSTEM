import './CSS/TeacherClass.css'
import Dashboard from '../Components/DashboardLayout'
import { useEffect, useState } from 'react'
import axios from 'axios'
const TeacherClass = () => {
  const [users,setUsers] = useState([])


  useEffect(()=>{
    let number = localStorage.getItem("number")
    let arr = []
      const fetchClass = async()=>{
    try{
      const res = await axios.get('/Data/classdetails.json')

      res.data.froeach((item)=>{
        item?.Subjects.froeach((s)=>{
          if(s.TeacherPhone==number){
            arr.push({class:item.Class,subject:s.Subject})
          }
      })
        
      });
      setClasses(res.data)
      
    } catch (error){
      console.log(error);
      
    }
  }
    fetchClass()
  },[])
  return (
   <>
  <Dashboard>
    
  </Dashboard>
   
   
   </>
  )
}

export default TeacherClass