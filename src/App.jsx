
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Componets/Navbar";
import Home from "./Componets/Home";
import About from "./Componets/About";
import Login from "./Componets/login";
import Register from "./Componets/Register";
import Contact from "./Componets/Contact";
import Preview from "./Componets/Preview";


function App() {
  // Global state for preview page
  const [contacts, setContacts] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [logins, setLogins] = useState([]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login logins={logins} setLogins={setLogins} />} />
        <Route path="/register" element={<Register registrations={registrations} setRegistrations={setRegistrations} />} />
        <Route path="/contact" element={<Contact contacts={contacts} setContacts={setContacts} />} />
        <Route path="/preview" element={<Preview contacts={contacts} registrations={registrations} logins={logins} />} />
      </Routes>
    </Router>
  );
}

export default App;
