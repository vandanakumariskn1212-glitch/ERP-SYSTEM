import { useEffect, useState } from 'react'
import Dashboard from '../Components/DashboardLayout'
import axios from 'axios'

const Fee = () => {
  const [teacher,setTeacher] = useState([])
  useEffect(() => {
    axios.get('/Data/Teacher.json')
      .then((res) => setTeacher(res.data))
      .catch((error) => console.error('Error fetching teachers:', error))
  }, [])
  return (
    <>
    <Dashboard>
        <h1>THis is Admin Fee Page</h1>
      <select name="teacher" id="">
        <option value=""></option>
        {teacher.map((tech) => (
          <option key={tech._id} value={tech.name}>{tech.name}</option>
        ))}
      </select>
    </Dashboard>
    </>
  )
}

export default Fee