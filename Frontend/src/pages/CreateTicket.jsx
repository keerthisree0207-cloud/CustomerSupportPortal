import { useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import Swal from "sweetalert2";

function CreateTicket()
{
    const [data,setData] = useState({

        title:"",
        description:"",
        priority:"LOW"

    });

    const handleChange = (e)=>{

        setData({

            ...data,

            [e.target.name]:e.target.value

        });
    }

    const createTicket = async()=>{

        try
        {
            const token =
                localStorage.getItem("TOKEN");

            const response = await API.post(

                "/ticketservice/create",

                data,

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

                    title:"Ticket Created Successfully"

                });

                setData({

                    title:"",
                    description:"",
                    priority:"LOW"

                });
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

                title:"Something went wrong"

            });
        }
    }

    return(
        <div>

            <Sidebar/>

            <div className="main-content">

                <h1
                    className="fw-bold mb-4"
                    style={{
                        color:"#0f172a"
                    }}
                >
                    Create Ticket
                </h1>

                <div
                    className="card glass-card shadow-lg p-5"
                    style={{
                        maxWidth:"700px"
                    }}
                >

                    <div className="mb-4">

                        <label className="form-label fw-semibold">
                            Ticket Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            className="form-control p-3"
                            placeholder="Enter ticket title"
                            value={data.title}
                            onChange={handleChange}
                            style={{
                                borderRadius:"14px"
                            }}
                        />

                    </div>

                    <div className="mb-4">

                        <label className="form-label fw-semibold">
                            Description
                        </label>

                        <textarea
                            name="description"
                            className="form-control p-3"
                            rows="5"
                            placeholder="Describe your issue..."
                            value={data.description}
                            onChange={handleChange}
                            style={{
                                borderRadius:"14px"
                            }}
                        ></textarea>

                    </div>

                    <div className="mb-4">

                        <label className="form-label fw-semibold">
                            Priority
                        </label>

                        <select
                            name="priority"
                            className="form-select p-3"
                            value={data.priority}
                            onChange={handleChange}
                            style={{
                                borderRadius:"14px"
                            }}
                        >

                            <option value="LOW">
                                LOW
                            </option>

                            <option value="MEDIUM">
                                MEDIUM
                            </option>

                            <option value="HIGH">
                                HIGH
                            </option>

                        </select>

                    </div>

                    <button
                        className="btn btn-primary p-3 fw-bold"
                        style={{
                            borderRadius:"14px"
                        }}
                        onClick={createTicket}
                    >
                        Submit Ticket
                    </button>

                </div>

            </div>

        </div>
    )
}

export default CreateTicket;