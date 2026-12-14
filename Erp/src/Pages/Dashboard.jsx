import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../Components/DashboardLayout'
import './Css.Dashboard.css'
import { PiStudentFill } from "react-icons/pi";
import { PiChalkboardTeacherBold } from "react-icons/pi";
import { SiGoogleclassroom } from "react-icons/si";
const Dashboard = () => {
  const role = localStorage.getItem('role') ?? ''
  const navigate = useNavigate()

  useEffect(()=>{
    const token = localStorage.getItem("token")
    if(!token){
        navigate('/login')
    }
  },[navigate])


  return (  
   
    <>
    <DashboardLayout>
      {
        role=="Admin"?(
         <>
         <div className="dashboard-cart-outer">
          <div className="dashboard-cards">
            <div className="dashboard-cart-icon-outer">
              <div className="dashboard-cart-icon"><PiStudentFill /></div>
            </div>
            <div className="dashboard-cart-text">
              <h3>2000+</h3>
              <p>Student Ragistered</p>
            </div>
          </div>
          <div className="dashboard-cards">
            <div className="dashboard-cart-icon-outer">
              <div className="dashboard-cart-icon">
              <PiChalkboardTeacherBold />
              </div>
            </div>
            <div className="dashboard-cart-text">
              <h3>70+</h3>
              <p>Teacher Working</p>
            </div>
          </div>
          <div className="dashboard-cards">
            <div className="dashboard-cart-icon-outer">
              <div className="dashboard-cart-icon"><SiGoogleclassroom /></div>
            </div>
            <div className="dashboard-cart-text">
              <h3>70+</h3>
              <p>Classes Provider</p>
            </div>
          </div>
         </div>
         
         </>
        ): role=="SuperAdmin"?(
          <h1>This is SUperAdmin Page</h1>
        ): (
          <h1>This is Teacher Page</h1>
        )
      }
      
    </DashboardLayout>
    
    </>
  )
}

export default Dashboard