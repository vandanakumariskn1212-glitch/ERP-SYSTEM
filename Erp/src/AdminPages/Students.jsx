import { useEffect, useState } from 'react'
import Dashboard from '../Components/DashboardLayout'
import axios from 'axios'
import { LuView } from "react-icons/lu";
import Table from 'react-bootstrap/esm/Table'
import Modal from 'react-bootstrap/Modal';
import './CSS/Students.css'
const Students = () => {
    const [studentlist, setStudentlist] = useState([])
    const [showmodal, setShowmodal] = useState(false)
    const [stdData, setStdData] = useState("")
    const setStudentData = (std) => {
        console.log(std);
        setStdData(std);
        setShowmodal(true);
    }
    useEffect(() => {
        axios.get('/Data/StudentsList.json')
            .then((res) => setStudentlist(res.data))
            .catch((error) => console.error('Error fetching students:', error))
    }, [])
    return (
        <Dashboard>
            <div className="student-heder">
                <h3>All Students</h3>
                <input type="search" placeholder='search by name,email,phone' />
            </div>
            <div className='student-container'>
                <Table className='table' cellPadding='0' cellSpacing='0' striped bgcolor>
                    <thead>
                        <tr>
                            <th>SR. NO.</th>
                            <th>Student Name</th>
                            <th>Student Number</th>
                            <th>Student Email</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {studentlist?.map((t) => (
                            <tr>
                                <td>{t._id}</td>
                                <td>{t.Name}</td>
                                <td>{t.PhoneNumber}</td>
                                <td>{t.Email}</td>
                                <td>
                                    <button onClick={() => setStudentData(t)} className='sub-edit-btnff' style={{ backgroundColor: "green" }} ><LuView /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>

                <Modal show={showmodal}>
                    <Modal.Header>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }} className='modal-heade-main'>
                            <h5>Student Data</h5>
                            <button className="all-create-class" onClick={() => setShowmodal(false)}>X</button>
                        </div>
                    </Modal.Header>

                        <Modal.Body className="student-view-modal-body">
                            <Table className='table-bordered table-striped border-secondary table-light align-middle'>
                              <tbody>
                                  <tr>
                                  <th>_id</th>
                                  <td>{stdData?._id}</td>
                                  </tr>

                                  <tr>
                                  <th>Registration Number</th>
                                  <td>{stdData?.REgNo}</td>
                                  </tr>

                                  <tr>
                                  <th>Name</th>
                                  <td>{stdData?.Name}</td>
                                  </tr>
                                  
                                  <tr>
                                  <th>Phone Number</th>
                                  <td>{stdData?.PhoneNumber}</td>
                                  </tr>
                                  
                                  <tr>
                                  <th>Email</th>
                                  <td>{stdData?.Email}</td>
                                  </tr>

                                  <tr>
                                  <th>Dob</th>
                                  <td>{stdData?.Dob}</td>
                                  </tr>

                                  <tr>
                                  <th>Gender</th>
                                  <td>{stdData?.Gender}</td>
                                  </tr>

                                  <tr>
                                  <th>Father's Name</th>
                                  <td>{stdData?.FathersName}</td>
                                  </tr>

                                  <tr>
                                  <th>Mother's Name</th>
                                  <td>{stdData?.MothersName}</td>
                                  </tr>
                                  
                                  <tr>
                                  <th>Aadhar Number</th>
                                  <td>{stdData?.AdharNumber}</td>
                                  </tr>
                                  
                                  <tr>
                                  <th>Last School</th>
                                  <td>{stdData?.LastSchool}</td>
                                  </tr>
                                  
                                  <tr>
                                  <th>Last Class</th>
                                  <td>{stdData?.LastClass}</td>
                                  </tr>
                                  
                                  {/* <tr>
                                  <th>Last School Code</th>
                                  <td>{studentlist.LastSchoolCode}</td>
                                  </tr>

                                  <tr>
                                  <th>Last Class Total Marks</th>
                                  <td>{studentlist.LastClassTotalMarks}</td>
                                  </tr>
                                  
                                  <tr>
                                  <th>Current Class</th>
                                  <td>{studentlist.CurrentClass}</td>
                                  </tr>

                                  <tr>
                                  <th>Photo</th>
                                  <td><img src={studentlist.Photo} width={60}/></td>
                                </tr> */}
                              </tbody>
                            </Table>
                    </Modal.Body>

                    {/* <Modal.Body>
                        <Table className='table' cellPadding='0' cellSpacing='0' striped bgcolor>
                            <tbody>
                                {
                                    stdData ? (
                                        <div>
                                            <p>Ragistrestion No:{stdData.REgNo}</p>
                                            <p>Name:{stdData.Name}</p>
                                            <p>Number:{stdData.PhoneNumber}</p>
                                            <p>Email:{stdData.Email}</p>
                                            <p>Class:{stdData.CurentClass}</p>
                                            <p>DOB:{stdData.DOB}</p>
                                            <p>Gender:{stdData.Gender}</p>
                                        </div>
                                    ) : (
                                        <p>
                                            lodii.
                                        </p>
                                    )
                                }
                            </tbody>
                        </Table>
                    </Modal.Body> */}
                </Modal>
            </div >
        </Dashboard >
    )
}

export default Students