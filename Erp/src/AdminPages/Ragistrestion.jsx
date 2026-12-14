import { useEffect, useState } from 'react'
import Dashboard from '../Components/DashboardLayout'
import axios from 'axios';
import './CSS/Ragistrastion.css'
const Ragistrestion = () => {
  const [classDetaile , setClassDetails] = useState([]);
  const [selectClass , setSelectClass] = useState("");
  let selectFee = classDetaile.find((t)=>{
    return t.class === selectClass
  })
  const totalFee = selectFee?.Fee?.reduce((acc,f)=>acc+f.Amount,0)

  useEffect (()=>{
    axios.get('/Data/ClassDeteils.json')
      .then((res) => setClassDetails(res.data))
      .catch((error) => console.error('Error fetching classes:', error))
  },[])
  console.log(selectClass);
  
  return (
   <>
   <Dashboard>
   <div className='ragistrastion-form' ><h2>Add Student</h2></div>
   <div className="ragistreastion-info">
    <span>Admistion Date:</span>
    <span>{new Date().toISOString().split('T')[0]}</span>
    <span>Ragistration number</span>
    <span>Auto</span>
    <span>Session</span>
    <span>2026-2027</span>
   </div>
   <div className="ragistration-contener">
    <label htmlFor="">Student Name</label>
    <input type="text" placeholder='Enter Student Name' name='name' /> 
    <label htmlFor="">Photo</label>
    <input type="file" name='file' /> 
    <label htmlFor="">Phone number</label>
    <input type="number" placeholder='Enter student Number' name='number' />
    <label htmlFor="">Emali</label>
    <input type="email" placeholder='Enter Email Id' name='email' /> 
    <label htmlFor="">DOB</label>
    <input type="date" placeholder='enter DOB' name='dob' />
    <label htmlFor="">Gender</label> <br />
   <span><span><input type="radio" value="male" name='Gender' />Male</span> 
   <span><input type="radio" value="fimale" name='Gender' />Fimale</span> 
   <span><input type="radio" value="other" name='Gender' />Other  </span></span> <br /> 
    <label htmlFor="">Adhar Number(optionl)</label>
    <input type="number" placeholder='Enter Adhar Number' />
    <label htmlFor="">Father Name</label>
    <input type="text" placeholder='Enter Father Name' name='fname' /> 
    <label htmlFor="">Mother Name</label>
    <input type="text" placeholder='Enter Mother Name' name='mname' /> 
    <label htmlFor="">Cotegory</label>
    <select name="catogry" id="">
      <option value="garnal">Garnal</option>
      <option value="obc">OBC</option>
      <option value="scst">SC/St</option>
      <option value="scst">EWS</option>
    </select> 
    <label htmlFor="">Address</label>
    <input type="text" placeholder='Enter Addres' name='Addres' /> 
    <label htmlFor="">Zip-Code</label>
    <input type="text" name='zipcode' placeholder='Zip-Code' /> 
    <h3>Last School Information</h3>
    <label htmlFor="">Last School Name</label>
    <input type="text" name='lstschoolname' placeholder='Last School Name..' /> 
    <label htmlFor="">Last School Class</label>
    <input type="text" name='lastschoolclass' placeholder='Last School Class' /> 
    <label htmlFor="">Last School Code</label>
    <input type="text" name='lastschoolcode' placeholder='Last School Code..' />

   </div>
   <div>
    <h2>Other Information</h2>
    <label>Class </label>
    <select name="class"  onChange={((e)=>(setSelectClass(e.target.value) ))} value={selectClass} >
      <option value="--">--Select Class--</option>
      {
        classDetaile.map((c)=>(
          <option key={c._id} value={c.class} > {c.class}</option>
        ))
      }
    </select>
      <h2>Fee Informaton</h2>
      {
        selectFee?.Fee.map((f)=>(
          <div>
            <label>{f.FeeType}</label>
            <span>{f.Amount}</span>
            <span>{f.PaymentType}</span>
          </div>
        ))
      }
      <h3>{totalFee || 0}</h3>
   </div>
   <button>submit</button>
   </Dashboard>
   </>
  )
}

export default Ragistrestion