import { useEffect, useState } from 'react'
import Dashboard from '../Components/DashboardLayout'
import './CSS/AllClass.css'
import Modal from 'react-bootstrap/Modal';
import './CSS/Subject.css'
import axios from 'axios';
import Table from 'react-bootstrap/Table'
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const Subjects = () => {
      const [modalShow,setModalShow] = useState(false);
      const [subject , setSubject] = useState([])
      useEffect(()=>{
        axios.get('/Data/Subject.json')
          .then((res) => setSubject(res.data))
          .catch((error) => console.error('Error fetching subjects:', error))
      },[])
  return (
   <>
 <Dashboard>
    <div className="all-classes-geader">
        <h3>All Subject </h3>
    <button className='all-create-class' onClick={()=>setModalShow(true)}>Create Subject</button>
    </div>
    <Table className='table' cellPadding='0' cellSpacing='0' striped bgcolor >
      <thead>
        <tr>
        <th>SR. No.</th>
        <th>Subjects Name</th>
        <th>Action</th>
      </tr>
      </thead>
    
    <tbody>
      {
        subject.map((subject)=>(
          <tr>
            <td>{subject._id}</td>
            <td>{subject.name}</td>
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
         <h3>Create Subject</h3>
        <button onClick={()=> setModalShow(false)}>X</button>
       </div>
    </Modal.Header>
   
    <Modal.Body className='subjectbody' >
        <input type="text" placeholder='Enter Subject name..'/>
          <button>Add</button>
    </Modal.Body>
    <Modal.Footer>

    </Modal.Footer>
   </Modal>
   
   
   </>
  )
}

export default Subjects