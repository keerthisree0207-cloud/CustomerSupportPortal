import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../services/api";
import { getComments, addComment } from "../services/commentApi";

function MyTickets() {

    const [tickets, setTickets] = useState([]);
    const [comments, setComments] = useState({});
    const [newComment, setNewComment] = useState({});

    const loadComments = async (ticketId) => {

        try {

            const data = await getComments(ticketId);

            setComments(prev => ({
                ...prev,
                [ticketId]: data
            }));

        }
        catch (error) {

            console.log(error);

        }
    };

    const submitComment = async (ticketId) => {

        try {

            if (!newComment[ticketId]) return;

            await addComment({

                ticketId: ticketId,

                author:
                    localStorage.getItem("USERNAME") ||
                    "Customer",

                message:
                    newComment[ticketId]

            });

            await loadComments(ticketId);

            setNewComment(prev => ({
                ...prev,
                [ticketId]: ""
            }));

        }
        catch (error) {

            console.log(error);

        }
    };

    const loadTickets = async () => {

        try {

            const token =
                localStorage.getItem("TOKEN");

            const response =
                await API.get(
                    "/ticketservice/mytickets",
                    {
                        headers: {
                            Token: token
                        }
                    }
                );

            if (response.data.code === 200) {

                setTickets(
                    response.data.tickets
                );

                response.data.tickets.forEach(
                    ticket => {

                        loadComments(
                            ticket.ticket_id
                        );

                    }
                );
            }

        }
        catch (error) {

            console.log(error);

        }
    };

    useEffect(() => {

        loadTickets();

    }, []);

    return (

        <div>

            <Sidebar />

            <div
                style={{
                    marginLeft: "260px",
                    padding: "30px",
                    background: "#f1f5f9",
                    minHeight: "100vh"
                }}
            >

                <h2 className="mb-4">
                    My Tickets
                </h2>

                {
                    tickets.length > 0 ?

                        tickets.map((ticket) => (

                            <div
                                key={ticket.ticket_id}
                                className="card shadow p-4 mb-4"
                            >

                                <h4>
                                    Ticket #
                                    {ticket.ticket_id}
                                </h4>

                                <p>
                                    <b>Title:</b>
                                    {" "}
                                    {ticket.title}
                                </p>

                                <p>
                                    <b>Description:</b>
                                    {" "}
                                    {ticket.description}
                                </p>

                                <p>
                                    <b>Priority:</b>
                                    {" "}
                                    {ticket.priority}
                                </p>

                                <p>
                                    <b>Status:</b>
                                    {" "}
                                    {ticket.status}
                                </p>

                                <hr />

                                <h5>
                                    Comments
                                </h5>

                                {
                                    comments[
                                        ticket.ticket_id
                                    ]?.length > 0 ?

                                        comments[
                                            ticket.ticket_id
                                        ].map(comment => (

                                            <div
                                                key={comment._id}
                                                className="border rounded p-2 mb-2"
                                            >

                                                <b>
                                                    {
                                                        comment.author
                                                    }
                                                </b>

                                                <br />

                                                {
                                                    comment.message
                                                }

                                            </div>

                                        ))

                                        :

                                        <p>
                                            No Comments Yet
                                        </p>
                                }

                                <div
                                    className="d-flex gap-2 mt-3"
                                >

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Add Comment"
                                        value={
                                            newComment[
                                                ticket.ticket_id
                                            ] || ""
                                        }
                                        onChange={(e) =>

                                            setNewComment(
                                                prev => ({
                                                    ...prev,
                                                    [ticket.ticket_id]:
                                                        e.target.value
                                                })
                                            )

                                        }
                                    />

                                    <button
                                        className="btn btn-primary"
                                        onClick={() =>
                                            submitComment(
                                                ticket.ticket_id
                                            )
                                        }
                                    >

                                        Add

                                    </button>

                                </div>

                            </div>

                        ))

                        :

                        <div
                            className="card p-4"
                        >

                            No Tickets Found

                        </div>
                }

            </div>

        </div>

    );
}

export default MyTickets;