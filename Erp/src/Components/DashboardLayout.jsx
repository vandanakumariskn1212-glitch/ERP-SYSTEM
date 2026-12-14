import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import { MdDashboard } from "react-icons/md";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { PiChalkboardTeacherBold } from "react-icons/pi";
import { SiGoogleclassroom } from "react-icons/si";
import { PiStudentBold } from "react-icons/pi";
import { MdSubject } from "react-icons/md";
import { IoSettings } from "react-icons/io5";
import { RiAccountCircleFill } from "react-icons/ri";
import { RiAdminFill } from "react-icons/ri";
import { MdOutlineAppRegistration } from "react-icons/md";

import './CSS/dasboardLayout.css'
const Dashboard = ({ children }) => {
  const role = localStorage.getItem('role') ?? 'Guest'
  const [isClose, setIsClose] = useState(false)
  const navigate = useNavigate()
  const handlsidebaar = () => {
    setIsClose(!isClose)
  }
  const tabs = {
    SuperAdmin: [
      { title: "Dashboard", path: "/Dashboard", icon: IoSettings },
      { title: "Admin", path: "/admin", icon: RiAdminFill },
    ],
    Admin: [
      { title: "Dashboard", path: "/Dashboard", icon: MdDashboard },
      { title: "Ragistrestion", path: "/ragistrestion", icon: MdOutlineAppRegistration },
      { title: "Teacher", path: "/teacher", icon: PiChalkboardTeacherBold },
      { title: "Student", path: "/student", icon: PiStudentBold },
      { title: "Class", path: "/AllClass", icon: SiGoogleclassroom },
      { title: "Fee", path: "/TotalFess", icon: FaIndianRupeeSign },
      { title: "Subject", path: "/subject", icon: MdSubject },
      { title: "Setting", path: "/adminsettings", icon: IoSettings },
    ],
    Teacher: [
      { title: "Dashboard", path: "/Dashboard", icon: MdDashboard },
      { title: "Student", path: "/student", icon: PiStudentBold },
      { title: "MyClass", path: "/Myclass", icon: SiGoogleclassroom },
      { title: "MySubject", path: "/Mysubject", icon: MdSubject },
      { title: "Fee", path: "/fee", icon: FaIndianRupeeSign },
      { title: "Profile", path: "/profile", icon: RiAccountCircleFill },
    ]
  };
  const roleTabs = tabs[role] || [];

  const handlelogout = () => {

    Swal.fire({
      title: "Are you sure to LogOut?",
      text: "You will be Logout from your dashboard!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes , Logout!"
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Logout!",
          text: "Logout successFully",
          icon: "success"
        })

        localStorage.removeItem('token')
        localStorage.removeItem('role')
        navigate('/login')
      }
      else {
        Swal.fire({
          title: "Cancelled",
          text: "You are still Logger in!",
          icon: "info"
        })
      }
    });


  }
    return (
      <>
        <div className="dasboardLayout-contenar">
          <div className={`sidebaar ${isClose ? "sidebaar-close" : ""}`}>
            <div className="logo">
              ERP Management
            </div>
            <div className="sidebar-item">
              {/* <NavLink to='/Dashboard' className={({isActive})=>`navlink ${isActive?"sidebar-active":""}`} > <MdDashboard /> <span>Dashboard</span></NavLink> */}
              {
                roleTabs.map((tab) => {
                  const Icon = tab.icon;
                  return (<NavLink key={tab.path} to={tab.path} className={({ isActive }) => `navlink ${isActive ? "sidebar-active" : ""}`} ><Icon />{!isClose && (<span>{tab.title}</span>)}</NavLink>)
                })
              }

              {/* <NavLink to='/teacher' className={({isActive})=>`navlink ${isActive?"sidebar-active":""}`} ><PiChalkboardTeacherBold /><span>Teacher</span></NavLink> */}
              {/* <NavLink to='/student' className={({isActive})=>`navlink ${isActive?"sidebar-active":""}`} ><PiStudentBold /><span>Student</span></NavLink> */}
              {/* <NavLink to='/subject' className={({isActive})=>`navlink ${isActive?"sidebar-active":""}`} ><MdSubject /><span>Subject</span></NavLink> */}
              {/* <NavLink to='/class' className={({isActive})=>`navlink ${isActive?"sidebar-active":""}`} ><SiGoogleclassroom /><span>Class</span></NavLink> */}
              {/* <NavLink to='/fee' className={({isActive})=>`navlink ${isActive?"sidebar-active":""}`} ><FaIndianRupeeSign /><span>Fee</span></NavLink> */}
              {/* <NavLink to='/setting' className={({isActive})=>`navlink ${isActive?"sidebar-active":""}`} ><IoSettings /><span>Setting</span></NavLink> */}
            </div>
            <div className="logout-oyter">
              <button className='sidbar-logout' onClick={handlelogout}>Logout</button>
            </div>
          </div>
          <div className="dasboardLayout-main">
            <div className="dasboardLayout-header">
              <button onClick={handlsidebaar} >X</button>
              <h1>Welcome Back ! {role} </h1>
            </div>
            <div className="dasboardLayout-content">
              {children}
            </div>
          </div>
        </div>

      </>
    )
  }

  export default Dashboard