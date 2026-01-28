import contactBg from "../assets/contact.jpg";
import { useState } from "react";


const Contact = ({ contacts = [], setContacts }) => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [editIdx, setEditIdx] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = () => {
    setContacts([...contacts, form]);
    setForm({ name: "", email: "", message: "" });
    alert("Message sent!");
  };

  const handleDelete = idx => {
    setContacts(contacts.filter((_, i) => i !== idx));
  };

  const handleEdit = idx => {
    setEditIdx(idx);
    setEditForm(contacts[idx]);
  };

  const handleEditSave = idx => {
    const updated = contacts.map((item, i) => i === idx ? editForm : item);
    setContacts(updated);
    setEditIdx(null);
  };

  const handleEditCancel = () => {
    setEditIdx(null);
  };

  return (
    <div style={{
      backgroundImage: `url(${contactBg})`,
      minHeight: "100vh",
      backgroundSize: "cover",
      color: "#fff",
      padding: "50px"
    }}>
      <h2>Contact Us</h2>
      <input 
        type="text" 
        placeholder="Name" 
        value={form.name} 
        onChange={e => setForm({...form, name: e.target.value})}
      /><br /><br />
      <input 
        type="email" 
        placeholder="Email" 
        value={form.email} 
        onChange={e => setForm({...form, email: e.target.value})}
      /><br /><br />
      <textarea 
        placeholder="Message" 
        value={form.message} 
        onChange={e => setForm({...form, message: e.target.value})}
      /><br /><br />
      <button onClick={handleSubmit}>Send</button>

      {/* Show all submissions below the button */}
      {contacts.length > 0 && (
        <div style={{marginTop: "40px", background: "rgba(0,0,0,0.5)", padding: "20px", borderRadius: "8px"}}>
          <h3>Submitted Details</h3>
          {contacts.map((item, idx) => (
            <div key={idx} style={{marginBottom: "20px", borderBottom: "1px solid #fff", paddingBottom: "10px"}}>
              {editIdx === idx ? (
                <>
                  <div>
                    <input type="text" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} placeholder="Name" />
                  </div>
                  <div>
                    <input type="email" value={editForm.email} onChange={e => setEditForm({...editForm, email: e.target.value})} placeholder="Email" />
                  </div>
                  <div>
                    <textarea value={editForm.message} onChange={e => setEditForm({...editForm, message: e.target.value})} placeholder="Message" />
                  </div>
                  <button onClick={() => handleEditSave(idx)}>Save</button>
                  <button onClick={handleEditCancel}>Cancel</button>
                </>
              ) : (
                <>
                  <div><strong>Name:</strong> {item.name}</div>
                  <div><strong>Email:</strong> {item.email}</div>
                  <div><strong>Message:</strong> {item.message}</div>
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

export default Contact;
