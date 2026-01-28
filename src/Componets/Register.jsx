import { useState } from "react";


const Register = ({ registrations = [], setRegistrations }) => {
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [editIdx, setEditIdx] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", password: "" });

  const handleRegister = () => {
    setRegistrations([...registrations, data]);
    setData({ name: "", email: "", password: "" });
    alert("Registration submitted!");
  };

  const handleDelete = idx => {
    setRegistrations(registrations.filter((_, i) => i !== idx));
  };

  const handleEdit = idx => {
    setEditIdx(idx);
    setEditForm(registrations[idx]);
  };

  const handleEditSave = idx => {
    const updated = registrations.map((item, i) => i === idx ? editForm : item);
    setRegistrations(updated);
    setEditIdx(null);
  };

  const handleEditCancel = () => {
    setEditIdx(null);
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

      {/* Show all registrations below the button */}
      {registrations.length > 0 && (
        <div style={{marginTop: "40px", background: "#f5f5f5", color: "#222", padding: "20px", borderRadius: "8px"}}>
          <h3>Registered Users</h3>
          {registrations.map((item, idx) => (
            <div key={idx} style={{marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px"}}>
              {editIdx === idx ? (
                <>
                  <div>
                    <input type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} placeholder="Name" />
                  </div>
                  <div>
                    <input type="email" value={editForm.email} onChange={e => setEditForm({...editForm, email: e.target.value})} placeholder="Email" />
                  </div>
                  <div>
                    <input type="password" value={editForm.password} onChange={e => setEditForm({...editForm, password: e.target.value})} placeholder="Password" />
                  </div>
                  <button onClick={() => handleEditSave(idx)}>Save</button>
                  <button onClick={handleEditCancel}>Cancel</button>
                </>
              ) : (
                <>
                  <div><strong>Name:</strong> {item.name}</div>
                  <div><strong>Email:</strong> {item.email}</div>
                  <div><strong>Password:</strong> {item.password}</div>
                  <button onClick={() => handleEdit(idx)} style={{marginRight: 8}}>Edit</button>
                  <button onClick={() => handleDelete(idx)}>Delete</button>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Register;
