import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import Swal from "sweetalert2";

function UserManager()
{
    const [users,setUsers] = useState([]);

    const [roles,setRoles] = useState([]);

    const loadUsers = async()=>{

        try
        {
            const token =
                localStorage.getItem("TOKEN");

            const response = await API.get(

                "/authservice/getallusers/1/10",

                {
                    headers:{
                        Token:token
                    }
                }
            );

            console.log(response.data);

            if(response.data.code === 200)
            {
                setUsers(response.data.users);

                setRoles(response.data.roles);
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

            Swal.fire({

                icon:"error",

                title:"Unable to load users"

            });
        }
    }

    useEffect(()=>{

        loadUsers();

    },[]);

    const getRoleName = (role)=>{

        const R = roles.find(
            (r)=>r.role === role
        );

        return R ? R.rolename : "Unknown";
    }

    return(
        <div>

            <Sidebar/>

            <div className="main-content">

                <h1
                    className="fw-bold mb-4"
                    style={{
                        color:"#0f172a",
                        fontSize:"55px"
                    }}
                >
                    User Manager
                </h1>

                <div className="card glass-card shadow-lg p-4">

                    <table className="table table-hover align-middle">

                        <thead
                            className="table-dark"
                        >

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Phone</th>

                                <th>Role</th>

                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                users.length > 0
                                ?
                                users.map((U,index)=>(

                                    <tr key={index}>

                                        <td>
                                            {U.id}
                                        </td>

                                        <td>
                                            {U.fullname}
                                        </td>

                                        <td>
                                            {U.email}
                                        </td>

                                        <td>
                                            {U.phone}
                                        </td>

                                        <td>

                                            {
                                                U.role === 3
                                                ?
                                                <span className="badge bg-danger p-2">
                                                    {
                                                        getRoleName(U.role)
                                                    }
                                                </span>

                                                :

                                                U.role === 2
                                                ?
                                                <span className="badge bg-warning text-dark p-2">
                                                    {
                                                        getRoleName(U.role)
                                                    }
                                                </span>

                                                :

                                                <span className="badge bg-success p-2">
                                                    {
                                                        getRoleName(U.role)
                                                    }
                                                </span>
                                            }

                                        </td>

                                        <td>

                                            {
                                                U.status === 1
                                                ?
                                                <span className="badge bg-success p-2">
                                                    Active
                                                </span>
                                                :
                                                <span className="badge bg-danger p-2">
                                                    Inactive
                                                </span>
                                            }

                                        </td>

                                    </tr>

                                ))

                                :

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="text-center p-4"
                                    >
                                        No Users Found
                                    </td>

                                </tr>
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    )
}

export default UserManager;