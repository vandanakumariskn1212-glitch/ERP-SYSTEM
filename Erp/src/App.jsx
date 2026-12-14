import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import { ToastContainer } from 'react-toastify'
import Subjects from './AdminPages/Subjects'
import AdminSettings from './AdminPages/AdminSettings'
import Ragistrestion from './AdminPages/Ragistrestion'
import Teacher from './AdminPages/Teacher'
import Fee from './AdminPages/Fee'
import AllClass from './AdminPages/AllClass'
import Students from './AdminPages/Students'
import TotalFess from './AdminPages/TotalFess'
import TeacherClass from './TeacherPages/TeacherClass'
const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path='/login' element={<Login />} />
          <Route path='/Dashboard' element={<Dashboard />} />
          <Route path='/subject' element={<Subjects/>} />
          <Route path='/adminsettings' element={<AdminSettings/>} />
          <Route path='/ragistrestion' element={<Ragistrestion/>} />
          <Route path='/teacher' element={<Teacher/>} />
          <Route path='/fee' element={<Fee/>} />
          <Route path='/AllClass' element={<AllClass/>} />
          <Route path='/student' element={<Students/>} />
          <Route path='/TotalFess' element={<TotalFess/>} />


          {/* teacher */}
          <Route path='/MyClass' element={<TeacherClass/>} />
        </Routes>
      </Router>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"

      />

    </>
  )
}

export default App