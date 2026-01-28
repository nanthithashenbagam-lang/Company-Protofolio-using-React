import { useState } from "react";

const Login = ({ logins = [], setLogins }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [editIdx, setEditIdx] = useState(null);
  const [editForm, setEditForm] = useState({ email: "", password: "" });

  const handleLogin = () => {
    setLogins([...logins, { email, password }]);
    setEmail("");
    setPassword("");
    alert("Login submitted!");
  };

  const handleDelete = idx => {
    setLogins(logins.filter((_, i) => i !== idx));
  };

  const handleEdit = idx => {
    setEditIdx(idx);
    setEditForm(logins[idx]);
  };

  const handleEditSave = idx => {
    const updated = logins.map((item, i) => i === idx ? editForm : item);
    setLogins(updated);
    setEditIdx(null);
  };

  const handleEditCancel = () => {
    setEditIdx(null);
  };

  return (
    <div style={{ padding: "50px" }}>
      <h2>Login</h2>
      <input 
        type="email" 
        placeholder="Email" 
        value={email} 
        onChange={e => setEmail(e.target.value)}
      /><br /><br />
      <input 
        type="password" 
        placeholder="Password" 
        value={password} 
        onChange={e => setPassword(e.target.value)}
      /><br /><br />
      <button onClick={handleLogin}>Login</button>

      {/* Show all login attempts below the button */}
      {logins.length > 0 && (
        <div style={{marginTop: "40px", background: "#f5f5f5", color: "#222", padding: "20px", borderRadius: "8px"}}>
          <h3>Login Attempts</h3>
          {logins.map((item, idx) => (
            <div key={idx} style={{marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px"}}>
              {editIdx === idx ? (
                <>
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

export default Login;
