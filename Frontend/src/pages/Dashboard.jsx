import Sidebar from "../components/Sidebar";

function Dashboard()
{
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
                    Dashboard
                </h1>

                <div className="row">

                    <div className="col-md-4 mb-4">

                        <div
                            className="card dashboard-card shadow-lg"
                            style={{
                                background:"linear-gradient(135deg,#2563eb,#1d4ed8)",
                                color:"white"
                            }}
                        >

                            <div className="card-body p-4">

                                <h5>Total Tickets</h5>

                                <h1 className="fw-bold mt-3">
                                    120
                                </h1>

                                <p>
                                    Active support requests
                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-4">

                        <div
                            className="card dashboard-card shadow-lg"
                            style={{
                                background:"linear-gradient(135deg,#16a34a,#15803d)",
                                color:"white"
                            }}
                        >

                            <div className="card-body p-4">

                                <h5>Resolved Tickets</h5>

                                <h1 className="fw-bold mt-3">
                                    80
                                </h1>

                                <p>
                                    Successfully resolved
                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-4 mb-4">

                        <div
                            className="card dashboard-card shadow-lg"
                            style={{
                                background:"linear-gradient(135deg,#dc2626,#b91c1c)",
                                color:"white"
                            }}
                        >

                            <div className="card-body p-4">

                                <h5>Pending Tickets</h5>

                                <h1 className="fw-bold mt-3">
                                    40
                                </h1>

                                <p>
                                    Awaiting resolution
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card glass-card shadow-lg p-5">

                    <h3 className="fw-bold mb-3">
                        Welcome to Customer Support Portal
                    </h3>

                    <p style={{fontSize:"17px"}}>
                        This platform helps customers raise support tickets,
                        track issue resolutions, and communicate with support agents
                        in an organized and secure environment.
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Dashboard;