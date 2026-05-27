import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

function MyTickets()
{
    const [tickets,setTickets] = useState([]);

    const loadTickets = async()=>{

        try
        {
            const token = localStorage.getItem("TOKEN");

            const response = await API.get(
                "/ticketservice/mytickets",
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

                <h2 className="mb-4">
                    My Tickets
                </h2>

                <div className="card glass-card shadow-1g p-4">

                    <table className="table table-hover custom-table">

                        <thead className="table-dark">

                            <tr>
                                <th>Ticket ID</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Priority</th>
                                <th>Status</th>
                            </tr>

                        </thead>

                        <tbody>

                            {
                                tickets.length > 0 ?

                                tickets.map((T,index)=>(

                                    <tr key={index}>

                                        <td>{T.ticket_id}</td>

                                        <td>{T.title}</td>

                                        <td>{T.description}</td>

                                        <td>

                                            {
                                                T.priority === "HIGH" ?

                                                <span className="badge bg-danger">
                                                    HIGH
                                                </span>

                                                :

                                                T.priority === "MEDIUM" ?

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
                                                T.status === "OPEN" ?

                                                <span className="badge bg-warning text-dark">
                                                    OPEN
                                                </span>

                                                :

                                                <span className="badge bg-success">
                                                    RESOLVED
                                                </span>
                                            }

                                        </td>

                                    </tr>

                                ))

                                :

                                <tr>

                                    <td colSpan="5" className="text-center">
                                        No Tickets Found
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

export default MyTickets;