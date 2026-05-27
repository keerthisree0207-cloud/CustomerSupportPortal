import { useState } from "react";
import API from "../services/api";
import Swal from "sweetalert2";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

function Login()
{
    const navigate = useNavigate();

    const [data,setData] = useState({
        username:"",
        password:""
    });

    const handleChange = (e)=>{
        setData({
            ...data,
            [e.target.name]:e.target.value
        })
    }

    const signin = async()=>{

        try
        {
            const response = await API.post(
                "/authservice/signin",
                data
            );

            if(response.data.code === 200)
            {
                localStorage.setItem(
                    "TOKEN",
                    response.data.jwt
                );

                Swal.fire({
                    icon:"success",
                    title:"Login Success"
                });

                navigate("/dashboard");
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
                background:"linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
                display:"flex",
                justifyContent:"center",
                alignItems:"center"
            }}
        >

            <motion.div
                initial={{opacity:0,y:50}}
                animate={{opacity:1,y:0}}
                transition={{duration:0.7}}
                className="shadow-lg"
                style={{
                    width:"420px",
                    background:"rgba(255,255,255,0.12)",
                    backdropFilter:"blur(12px)",
                    borderRadius:"24px",
                    padding:"40px",
                    color:"white"
                }}
            >

                <div className="text-center mb-4">

                    <h1 className="fw-bold">
                        Support Portal
                    </h1>

                    <p>
                        Customer Ticketing System
                    </p>

                </div>

                <input
                    type="text"
                    name="username"
                    placeholder="Enter Email"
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
                    placeholder="Enter Password"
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
                    onClick={signin}
                >
                    Login
                </button>

                <div className="text-center mt-4">

                    <span>
                        New User ?
                    </span>

                    <Link
                        to="/signup"
                        style={{
                            color:"white",
                            marginLeft:"5px",
                            fontWeight:"bold"
                        }}
                    >
                        Signup
                    </Link>

                </div>

            </motion.div>

        </div>
    )
}

export default Login;