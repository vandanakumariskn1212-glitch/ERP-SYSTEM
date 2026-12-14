import { useEffect, useState } from 'react'
import axios from 'axios'
import './Css/Login.css'
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify'
const Login = () => {
    const [user, setUser] = useState([])
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState(1)
    const nagivet = useNavigate()
    useEffect(() => {
        axios.get("/Data/User.json")
            .then((res) => setUser(res.data))
            .catch((error) => console.error('Error fetching users:', error))
    }, [])
    const otpSend = async () => {
        let existingUser = user.find((u) => u?.email == email)
        console.log(existingUser);

        if (email == existingUser?.email) {
            setStep(2)
        }
        else {
            toast('Invelid user');
        }
    }
    const otpvrify = () => {
        let existingUser = user.find((u) => u?.email == email)
        console.log(existingUser);
        if (existingUser.otp == otp) {
            localStorage.setItem("token", existingUser.token)
            localStorage.setItem("role", existingUser.role)
            localStorage.setItem("number", existingUser?.mobile)
            nagivet('/Dashboard')
            toast.success('✅ Login Successfully');
        }
        else {
            toast.error('Invelid otp');
        }


    }
    return (
        <>
           <div className='login-main'>
            <div className='login-contener' >
            <div className="login-contener-img"></div>
            <div className="login-contener-text">
            <div className="login-contener-tex-cart">
                <h2 >School Management System</h2>
                <p>Sign to continue to your school dashboard</p>
                  
                 <input type="text " placeholder='✉️Enter School email' onChange={(e) => setEmail(e.target.value)} /> <br /> <br />
            {
                step == 2 ?
                    <div>
                    <input type="text " placeholder='👀Enter OTP' onChange={(e) => setOtp(e.target.value)} /> <br /> <br />
                    </div> : ""
            }
            {
                step == 2 ? <button onClick={otpvrify} > Verify otp</button> : <button onClick={otpSend} > Send otp</button>
            }

            </div>
            </div>
            </div>
           </div>


        </>
    )
}

export default Login