import React from "react";

const Preview = ({ contacts = [], registrations = [], logins = [] }) => {
  return (
    <div style={{ padding: "50px", maxWidth: 800, margin: "0 auto" }}>
      <h1>Portfolio Preview</h1>

      <section style={{ marginBottom: 40 }}>
        <h2>Contact Submissions</h2>
        {contacts.length === 0 ? <div>No contact submissions.</div> :
          contacts.map((item, idx) => (
            <div key={idx} style={{ marginBottom: 20, borderBottom: "1px solid #ccc", paddingBottom: 10 }}>
              <div><strong>Name:</strong> {item.name}</div>
              <div><strong>Email:</strong> {item.email}</div>
              <div><strong>Message:</strong> {item.message}</div>
            </div>
          ))}
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2>Registered Users</h2>
        {registrations.length === 0 ? <div>No registrations.</div> :
          registrations.map((item, idx) => (
            <div key={idx} style={{ marginBottom: 20, borderBottom: "1px solid #ccc", paddingBottom: 10 }}>
              <div><strong>Name:</strong> {item.name}</div>
              <div><strong>Email:</strong> {item.email}</div>
              <div><strong>Password:</strong> {item.password}</div>
            </div>
          ))}
      </section>

      <section>
        <h2>Login Attempts</h2>
        {logins.length === 0 ? <div>No login attempts.</div> :
          logins.map((item, idx) => (
            <div key={idx} style={{ marginBottom: 20, borderBottom: "1px solid #ccc", paddingBottom: 10 }}>
              <div><strong>Email:</strong> {item.email}</div>
              <div><strong>Password:</strong> {item.password}</div>
            </div>
          ))}
      </section>
    </div>
  );
};

export default Preview;
