import { useEffect, useState } from 'react'
import Dashboard from '../Components/DashboardLayout'
import './CSS/AllClass.css'
import Modal from 'react-bootstrap/Modal';
import Table from 'react-bootstrap/Table'
import axios from 'axios';
import { LuView } from "react-icons/lu";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
const AllClass = () => {
  const [modalShow, setModalShow] = useState(false)
  const [modalClass, setModalClass] = useState(false)
  const [teacher, setTeacher] = useState([])
  const [subject, setSubject] = useState([]);
  const [classes, setClasses] = useState([])
  const [classData, setClassData] = useState([])
  const [rows, setRows] = useState([{ teacher: "", subject: "" },])
  const [data ,setData] = useState([{FeeType:"", PaymentType:""},])
  useEffect(() => {
    axios.get('/Data/Teacher.json')
      .then((res) => setTeacher(res.data))
      .catch((error) => console.error('Error fetching teachers:', error));
    axios.get('/Data/Subject.json')
      .then((res) => setSubject(res.data))
      .catch((error) => console.error('Error fetching subjects:', error));
    axios.get('/Data/ClassDeteils.json')
      .then((res) => setClasses(res.data))
      .catch((error) => console.error('Error fetching classes:', error));
  }, [])
  const hendalclick = () => {
    setRows([...rows, { teacher: "", subject: "" }])
  }
  const viewdata = (c) => {
    console.log(c);
    setModalClass(true)
    setClassData(c)
  }
  const createclass = () => {
    alert("Class Create Done !")
  }
  const hendalclickMore=()=>{
    setData([...data , { FeeType: "", PaymentType: ""}])
  }
  return (
    <>
      <Dashboard>
        <div className="all-classes-geader">
          <h3>All Class </h3>
          <button className='all-create-class' onClick={() => setModalShow(true)} >Create Class</button>
        </div>
        <div className='all-classes-datashow' >
          <Table border='1' bordered striped  >
            <thead>
              <tr>
                <td>Sr. No.</td>
                <td>Classes</td>
                <td>Action</td>
              </tr>
            </thead>
            <tbody>
              {
                classes.map((c) => (
                  <tr>
                    <td>{c._id}</td>
                    <td>{c.class}</td>
                    <td>
                      <button className='sub-edit-btn'><FaEdit /></button>
                      <button onClick={() => viewdata(c)} className='sub-edit-btn' style={{ backgroundColor: "green" }} ><LuView /></button>
                      <button className='sub-edit-btn aaa'><MdDeleteForever /></button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </Table>
        </div>
      </Dashboard>
      <Modal show={modalShow} centered >
        <Modal.Header>
          <div className="modal-main">
            <h3>Create Class</h3>
            <button onClick={() => setModalShow(false)}>X</button>
          </div>
        </Modal.Header>
        <Modal.Body>
          Chuse Class: <input type="text" className='class-option' placeholder='Enter Class Name..' />
          {
            rows.map((_, index) => (
              <div key={index} >
                <select className='teachet-option' name="" id="">
                  <option value="">--Select Teacher--</option>
                  {
                    teacher.map((t) => (
                      <option value={t._id}>{t.name}</option>
                    ))
                  }
                </select> <br />
                <select className='subject-option' name="" id="">
                  <option value="">--Select Subject--</option>
                  {
                    subject.map((s) => (
                      <option value={s._id}>{s.name}</option>
                    ))
                  }
                </select>
              </div>
            ))
          }
          <button className='main-btnn' onClick={hendalclick} >Add More</button> <br />
          <h1>Fee</h1>
          <select className='teachet-option' name="" id="">
            <option value="--">--Select Fee Type--</option>
            <option value="examfee">Exam Fee</option>
            <option value="tustionfee">Tustion Fee</option>
            <option value="Admistion">Admistion Fee</option>
            <option value="other">Other</option>
          </select> <br />
          <input className='teachet-option' type="text" name="fee" placeholder='Enter Fee in Rupees' />
          <br />
          <input className='fee-stetment' type="radio" value='mounthly' /> Mountly
          <input className='fee-stetment' type="radio" value='yearly' /> Yearly
          <input className='fee-stetment' type="radio" value='onetime' /> Ont-time <br />
          <button className='main-btnn' onClick={hendalclickMore} >Add More</button> 

          <button className='main-btm' onClick={createclass} >Create Class</button>
        </Modal.Body>
        <Modal.Footer>
        </Modal.Footer>
      </Modal>
      <Modal show={modalClass} centered >
        <Modal.Header>
          <div className="modal-main">
            <h3>{classData?.class ?? "Class Name"}</h3>
            <button onClick={() => setModalClass(false)}>X</button>
          </div>
        </Modal.Header>
        <Modal.Body>
          <Table border='1' striped bordered style={{ textAlign: "center" }}>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Teacher</th>
              </tr>
            </thead>
            <tbody>
              {
                classData?.subject?.map((d) => (
                  <tr>
                    <td>
                      {d.subject}
                    </td>
                    <td>{d.teacher}</td>
                  </tr>
                ))
              }
            </tbody>
          </Table>
          <h1>Fee</h1>
          <Table border='1' striped bordered style={{ textAlign: "center" }}>
            <thead>
              <tr>
                <th>Fee Type</th>
                <th>Fee Amount</th>
                <th>Peyment Type</th>
              </tr>
            </thead>
            <tbody>
              {
                classData?.Fee?.map((f) => (
                  <tr>
                    <td>{f.FeeType}</td>
                    <td>{f.Amount}</td>
                    <td>{f.PaymentType}</td>
                  </tr>
                ))
              }
            </tbody>
          </Table>
        </Modal.Body>
      </Modal>
    </>
  )
}
export default AllClass