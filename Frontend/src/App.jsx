import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import CreateTicket from "./pages/CreateTicket";
import MyTickets from "./pages/MyTickets";
import TicketManager from "./pages/TicketManager";
import UserManager from "./pages/UserManager";
import Profile from "./pages/Profile";

function App()
{
    return(
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login/>}/>
                <Route path="/signup" element={<Signup/>}/>
                <Route path="/dashboard" element={<Dashboard/>}/>
                <Route path="/createticket" element={<CreateTicket/>}/>
                <Route path="/mytickets" element={<MyTickets/>}/>
                <Route path="/ticketmanager" element={<TicketManager/>}/>
                <Route path="/usermanager" element={<UserManager/>}/>
                <Route path="/profile" element={<Profile/>}/>

            </Routes>

        </BrowserRouter>
    )
}

export default App;