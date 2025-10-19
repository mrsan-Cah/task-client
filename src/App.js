import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateProject from "./pages/CreateProject";
import CreateTask from "./pages/CreateTask";
import EditProject from "./pages/EditProject";
import EditTask from "./pages/EditTask";


function App() {
  return (
    <div>
      <Navbar />
      <div>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/createproject" element={<CreateProject />} />
          <Route path="/createtask" element={<CreateTask />} />
          <Route path="/editproject/:id" element={<EditProject />} />
          <Route path="/edittask/:id" element={<EditTask />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

export default App;
