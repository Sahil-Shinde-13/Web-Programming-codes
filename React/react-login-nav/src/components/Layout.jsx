import { Routes, Route, Link } from "react-router-dom"
import Home from "./Home"
import About from "./About"
import Contact from "./Contact"
import ProtectedRoute from "./ProtectedRoute"
import Dashboard from "./Dashboard"
import Login from "./Login"

function Layout() {
  return (
    <div>
        <img src="https://tse2.mm.bing.net/th/id/OIP.RAA7t8bnM0PGmfl4qNhMngHaHa?r=0&w=512&h=512&rs=1&pid=ImgDetMain&o=7&rm=3" height={100}  alt="" />
        <hr />
        <Link to="/">Home</Link> {"  |  "}
        <Link to="/about">About</Link> {"  |  "}
        <Link to="/contact">Contact</Link> {"  |  "}
        <Link to="/dashboard">Dashboard</Link> {"  |  "}
        <Link to="/login">Sign In</Link>
        <hr />
        
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/dashboard" element={<ProtectedRoute>
                                                  <Dashboard/>
                                              </ProtectedRoute>}/>
        </Routes>
    </div>
  )
}

export default Layout