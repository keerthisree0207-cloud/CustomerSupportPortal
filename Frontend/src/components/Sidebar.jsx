import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Sidebar()
{
    const navigate = useNavigate();

    const [fullname,setFullname] = useState("");

    const [menus,setMenus] = useState([]);

    const loadUserInfo = async()=>{

        try
        {
            const token = localStorage.getItem("TOKEN");

            const response = await API.get(
                "/authservice/uinfo",
                {
                    headers:{
                        Token:token
                    }
                }
            );

            if(response.data.code === 200)
            {
                setFullname(response.data.fullname);

                setMenus(response.data.menulist);
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    useEffect(()=>{
        loadUserInfo();
    },[])

    const getPath = (menu)=>{

        switch(menu)
        {
            case "Dashboard":
                return "/dashboard";

            case "Create Ticket":
                return "/createticket";

            case "My Tickets":
                return "/mytickets";

            case "Ticket Manager":
                return "/ticketmanager";

            case "User Manager":
                return "/usermanager";

            case "My Profile":
                return "/profile";

            default:
                return "/";
        }
    }

    const logout = ()=>{

        localStorage.removeItem("TOKEN");

        navigate("/");
    }

    return(
        <div
            style={{
                width:"250px",
                height:"100vh",
                background:"linear-gradient(180deg,#0f172a,#1e293b,#111827)",
                color:"white",
                position:"fixed",
                left:"0",
                top:"0",
                padding:"25px",
                display:"flex",
                flexDirection:"column",
                justifyContent:"space-between",
                boxShadow:"0 0 20px rgba(0,0,0,0.3)"
            }}
        >

            <div>

                <div className="text-center mb-5">

                    <div
                        style={{
                            width:"80px",
                            height:"80px",
                            borderRadius:"50%",
                            background:"#2563eb",
                            display:"flex",
                            justifyContent:"center",
                            alignItems:"center",
                            margin:"auto",
                            fontSize:"30px",
                            fontWeight:"bold"
                        }}
                    >
                        {fullname.charAt(0)}
                    </div>

                    <h4 className="mt-3">
                        {fullname}
                    </h4>

                    <small style={{color:"#cbd5e1"}}>
                        Customer Support Portal
                    </small>

                </div>

                <div className="d-flex flex-column gap-3">

                    {
                        menus.map((M,index)=>(
                            <Link
                                key={index}
                                className="sidebar-btn"
                                to={getPath(M.menu)}
                            >
                                {M.menu}
                            </Link>
                        ))
                    }

                </div>

            </div>

            <button
                className="btn btn-danger"
                style={{
                    borderRadius:"12px",
                    padding:"12px"
                }}
                onClick={logout}
            >
                Logout
            </button>

        </div>
    )
}

export default Sidebar;