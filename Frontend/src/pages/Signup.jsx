import { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";
import { useNavigate,Link } from "react-router-dom";
import { motion } from "framer-motion";

function Signup()
{
    const navigate = useNavigate();

    const [data,setData] = useState({
        fullname:"",
        email:"",
        phone:"",
        password:""
    });

    const handleChange=(e)=>{
        setData({
            ...data,
            [e.target.name]:e.target.value
        })
    }

    const signup = async()=>{

        try
        {
            const response = await API.post(
                "/authservice/signup",
                data
            );

            if(response.data.code === 200)
            {
                Swal.fire({
                    icon:"success",
                    title:"Account Created"
                });

                navigate("/");
            }
            else
            {
                Swal.fire({
                    icon:"error",
                    title:response.data.message
                });
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    return(
        <div
            style={{
                minHeight:"100vh",
                background:"linear-gradient(135deg,#2563eb,#1d4ed8,#0f172a)",
                display:"flex",
                justifyContent:"center",
                alignItems:"center"
            }}
        >

            <motion.div
                initial={{opacity:0,scale:0.9}}
                animate={{opacity:1,scale:1}}
                transition={{duration:0.5}}
                className="shadow-lg"
                style={{
                    width:"450px",
                    background:"rgba(255,255,255,0.12)",
                    backdropFilter:"blur(12px)",
                    borderRadius:"24px",
                    padding:"40px",
                    color:"white"
                }}
            >

                <div className="text-center mb-4">

                    <h1 className="fw-bold">
                        Create Account
                    </h1>

                    <p>
                        Join Customer Support Portal
                    </p>

                </div>

                <input
                    type="text"
                    name="fullname"
                    placeholder="Full Name"
                    className="form-control mb-3 p-3"
                    onChange={handleChange}
                    style={{
                        borderRadius:"14px",
                        border:"none"
                    }}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="form-control mb-3 p-3"
                    onChange={handleChange}
                    style={{
                        borderRadius:"14px",
                        border:"none"
                    }}
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    className="form-control mb-3 p-3"
                    onChange={handleChange}
                    style={{
                        borderRadius:"14px",
                        border:"none"
                    }}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    className="form-control mb-4 p-3"
                    onChange={handleChange}
                    style={{
                        borderRadius:"14px",
                        border:"none"
                    }}
                />

                <button
                    className="btn btn-light w-100 p-3 fw-bold"
                    style={{
                        borderRadius:"14px"
                    }}
                    onClick={signup}
                >
                    Signup
                </button>

                <div className="text-center mt-4">

                    <span>
                        Already have account ?
                    </span>

                    <Link
                        to="/"
                        style={{
                            color:"white",
                            marginLeft:"5px",
                            fontWeight:"bold"
                        }}
                    >
                        Login
                    </Link>

                </div>

            </motion.div>

        </div>
    )
}

export default Signup;