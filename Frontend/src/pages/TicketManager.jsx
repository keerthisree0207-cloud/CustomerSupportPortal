import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import Swal from "sweetalert2";

function TicketManager()
{
    const [tickets,setTickets] = useState([]);

    const loadTickets = async()=>{

        try
        {
            const token = localStorage.getItem("TOKEN");

            const response = await API.get(
                "/ticketservice/manager",
                {
                    headers:{
                        Token:token
                    }
                }
            );

            if(response.data.code === 200)
            {
                setTickets(response.data.tickets);
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    useEffect(()=>{
        loadTickets();
    },[])

    const resolveTicket = async(id)=>{

        try
        {
            const token = localStorage.getItem("TOKEN");

            const response = await API.put(
                `/ticketservice/resolve/${id}`,
                {},
                {
                    headers:{
                        Token:token
                    }
                }
            );

            if(response.data.code === 200)
            {
                Swal.fire({
                    icon:"success",
                    title:"Ticket Resolved"
                });

                loadTickets();
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    return(
        <div>

            <Sidebar/>

            <div className="main-content">

                <h1
                    className="fw-bold mb-4"
                >
                    Ticket Manager
                </h1>

                <div className="card glass-card shadow-lg p-4">

                    <table className="table table-hover custom-table">

                        <thead className="table-dark">

                            <tr>
                                <th>ID</th>
                                <th>Customer</th>
                                <th>Title</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            {
                                tickets.map((item,index)=>{

                                    const T = item[0];

                                    const customer =
                                            item[1];

                                    return(

                                        <tr key={index}>

                                            <td>
                                                {T.ticket_id}
                                            </td>

                                            <td>
                                                {customer}
                                            </td>

                                            <td>
                                                {T.title}
                                            </td>

                                            <td>

                                                {
                                                    T.priority === "HIGH"
                                                    ?
                                                    <span className="badge bg-danger">
                                                        HIGH
                                                    </span>

                                                    :

                                                    T.priority === "MEDIUM"
                                                    ?
                                                    <span className="badge bg-warning text-dark">
                                                        MEDIUM
                                                    </span>

                                                    :

                                                    <span className="badge bg-success">
                                                        LOW
                                                    </span>
                                                }

                                            </td>

                                            <td>

                                                {
                                                    T.status === "OPEN"
                                                    ?
                                                    <span className="badge bg-warning text-dark">
                                                        OPEN
                                                    </span>
                                                    :
                                                    <span className="badge bg-success">
                                                        RESOLVED
                                                    </span>
                                                }

                                            </td>

                                            <td>

                                                {
                                                    T.status === "OPEN"
                                                    &&
                                                    <button
                                                        className="btn btn-success btn-sm"
                                                        onClick={()=>
                                                            resolveTicket(
                                                                T.ticket_id
                                                            )
                                                        }
                                                    >
                                                        Resolve
                                                    </button>
                                                }

                                            </td>

                                        </tr>
                                    )
                                })
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    )
}

export default TicketManager;