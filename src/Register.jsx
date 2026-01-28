import { useState } from "react";

const Register = () => {
  const [data, setData] = useState({ name: "", email: "", password: "" });

  const handleRegister = () => {
    console.log("Register data:", data);
    alert("Registration submitted!");
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>Register</h2>
      <input 
        type="text" 
        placeholder="Name" 
        value={data.name} 
        onChange={e => setData({...data, name: e.target.value})}
      /><br /><br />
      <input 
        type="email" 
        placeholder="Email" 
        value={data.email} 
        onChange={e => setData({...data, email: e.target.value})}
      /><br /><br />
      <input 
        type="password" 
        placeholder="Password" 
        value={data.password} 
        onChange={e => setData({...data, password: e.target.value})}
      /><br /><br />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Register;
