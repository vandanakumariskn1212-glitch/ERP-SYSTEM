import { useEffect, useState } from 'react'
import Dashboard from '../Components/DashboardLayout'
import './CSS/AllClass.css'
import Modal from 'react-bootstrap/Modal';
import './CSS/Teacher.css'
import axios from 'axios';
import Table from 'react-bootstrap/Table'
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
const Teacher = () => {
  const [modalShow, setModalShow] = useState(false)
  const [teacher, setTeacher] = useState([])
      useEffect(()=>{
        axios.get('/Data/Teacher.json')
          .then((res) => setTeacher(res.data))
          .catch((error) => console.error('Error fetching teachers:', error))
      },[])
  return (
    <>
      <Dashboard>
        <div className="all-classes-geader">
          <h3>All Teacher </h3>
          <button className='all-create-class' onClick={() => setModalShow(true)}>Create Teachet</button>
        </div>
              <Table className='Tetable' cellPadding='0' cellSpacing='0' striped bgcolor >
        <thead>
          <tr>
            <th>SR No</th>
            <th>Teacher Name</th>
            <th>Teacher Mobile number</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {
                  teacher.map((subject)=>(
                    <tr>
                      <td>{subject._id}</td>
                      <td>{subject.name}</td>
                      <td>{subject.number}</td>
                      <td>
                        <button className='sub-edit-btn' ><FaEdit /></button>
                        <button className='sub-edit-btn aaa' ><MdDeleteForever /></button>
                      </td>
                    </tr>
                  ))
                }
        </tbody>
      </Table>
      </Dashboard>


      <Modal show={modalShow} centered >
        <Modal.Header>
          <div className="modal-main">
            <h3>Create Teachers</h3>
            <button onClick={() => setModalShow(false)}>X</button>
          </div>
        </Modal.Header>
        <Modal.Body className='teacher-form'>
          <input type="text" placeholder='Enter Teacher Name..' />
          <input type="number" placeholder='Enter Mobile number..' />
          <button>Add Teacher</button>
        </Modal.Body>
        <Modal.Footer>

        </Modal.Footer>
      </Modal>

    </>
  )
}

export default Teacher