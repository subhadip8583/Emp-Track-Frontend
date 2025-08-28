import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import EmployeeDetailsCard from "./components/add";
import RegisterForm from "./components/signup"; // adjust path if needed
import AddPerformance from "./components/addperformance"; // adjust path if needed
import Login from "./components/login"; // adjust path if needed
import Home from "./components/Home"; // adjust path if needed  
import ViewScore from "./components/viewScore";
import UpdatePerformance from "./components/update"; 
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/add" element={<EmployeeDetailsCard />} />
        <Route path="/signup" element={<RegisterForm />} />
        <Route path="/performance/add/:id" element={<AddPerformance />} />
        <Route path="/viewScore/:id" element={<ViewScore />} />
         <Route path="/update-performance/:id" element={<UpdatePerformance />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
