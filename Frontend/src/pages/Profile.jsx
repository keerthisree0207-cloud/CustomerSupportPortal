import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function Profile()
{
    const [user,setUser] = useState(null);
    const [role,setRole] = useState("");

    const loadProfile = async()=>{

        try
        {
            const token = localStorage.getItem("TOKEN");

            const response = await API.get(
                "/authservice/profile",
                {
                    headers:{
                        Token:token
                    }
                }
            );

            if(response.data.code === 200)
            {
                setUser(response.data.user[0]);

                setRole(response.data.user[1].rolename);
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    useEffect(()=>{
        loadProfile();
    },[])

    return(
        <div>

            <Sidebar/>

            <div
                style={{
                    marginLeft:"260px",
                    padding:"30px",
                    background:"#f1f5f9",
                    minHeight:"100vh"
                }}
            >

                <div className="card shadow border-0 p-5">

                    <h2 className="mb-4">
                        My Profile
                    </h2>

                    {
                        user &&
                        <>
                            <h5>Name : {user.fullname}</h5>

                            <h5>Email : {user.email}</h5>

                            <h5>Phone : {user.phone}</h5>

                            <h5>Role : {role}</h5>
                        </>
                    }

                </div>

            </div>

        </div>
    )
}

export default Profile;