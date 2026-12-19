import { useEffect, useState } from "react";

import {
  saveComplaints,
  getComplaints,
  saveComplaint,
  deleteSavedComplaint,
  addPendingAction,
  applyPendingActions,
  syncPendingActions,
} from "./offlineDB";

function Admin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(false);

  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");


  const API = "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app//api/complaints";

  // Check admin login
  useEffect(() => {
    if (sessionStorage.getItem("adminLogin") === "true") {
      setIsLogin(true);
    }
  }, []);

  // Admin Login
  const login = (e) => {
    e.preventDefault();

    if (email === "admin@gmail.com" && password === "admin123") {
      setIsLogin(true);
      sessionStorage.setItem("adminLogin", "true");
      alert("Login successful!");
    } else {
      alert("Wrong email or password");
    }
  };

  // Admin Logout
  const logout = () => {
    setIsLogin(false);
    sessionStorage.removeItem("adminLogin");
    setEmail("");
    setPassword("");
  };

  // Get complaints
  const getAllComplaints = async () => {
    try {
      // First try to sync pending actions
      await syncPendingActions(API);

      // Fetch from local backend
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();

      const updatedData = await applyPendingActions(data);

      await saveComplaints(updatedData);
      setComplaints(updatedData);

    } catch (error) {
      console.log("Loading saved complaints:", error.message);

      const savedComplaints = await getComplaints();
      const updatedData = await applyPendingActions(savedComplaints);

      setComplaints(updatedData);
    }
  };

  // Load complaints and retry when browser comes online
  useEffect(() => {
    if (!isLogin) return;

    getAllComplaints();

    const handleOnline = () => {
      getAllComplaints();
    };

    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("online", handleOnline);
    };
  }, [isLogin]);

  // Update status
  const updateStatus = async (id, status) => {
    const complaint = complaints.find(
      (item) => item._id === id
    );

    if (!complaint) return;

    const updatedComplaint = {
      ...complaint,
      status,
    };

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const result = await response.json();

      await saveComplaint(result.complaint);

      setComplaints((previous) =>
        previous.map((item) =>
          item._id === id ? result.complaint : item
        )
      );

    } catch (error) {
      console.log("Saving status locally:", error.message);

      await saveComplaint(updatedComplaint);

      await addPendingAction({
        type: "UPDATE",
        complaintId: id,
        status,
      });

      setComplaints((previous) =>
        previous.map((item) =>
          item._id === id ? updatedComplaint : item
        )
      );

      alert("Status saved locally. It will sync when the backend is available.");
    }
  };

  // Delete complaint
  const deleteComplaint = async (id) => {
    if (!window.confirm("Are you sure you want to delete?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      await deleteSavedComplaint(id);

      setComplaints((previous) =>
        previous.filter((item) => item._id !== id)
      );

    } catch (error) {
      console.log("Saving delete locally:", error.message);

      await deleteSavedComplaint(id);

      await addPendingAction({
        type: "DELETE",
        complaintId: id,
      });

      setComplaints((previous) =>
        previous.filter((item) => item._id !== id)
      );

      alert("Complaint deleted locally. It will sync when the backend is available.");
    }
  };

  // Admin Login Page
  if (!isLogin) {
    return (
      <div className="admin-page">
        <form className="admin-login" onSubmit={login}>
          <h1>Admin Login</h1>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            autoComplete="off"
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button onClick={logout}>Logout</button>
      </div>

      <h2>All Student Complaints</h2>

      <div className="admin-summary">
        <div>Total Complaints: {complaints.length}</div>

        <div>
          Pending:{" "}
          {complaints.filter((item) => item.status === "Pending").length}
        </div>

        <div>
          In Progress:{" "}
          {complaints.filter((item) => item.status === "In Progress").length}
        </div>

        <div>
          Resolved:{" "}
          {complaints.filter((item) => item.status === "Resolved").length}
        </div>
      </div>

      <div className="admin-controls">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Complaints</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
        </select>

        <input
          type="text"
          placeholder="Search student name or roll number"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="complaints-list">
        <div className="complaints-table-container">
          <table className="complaints-table">
            <thead>
              <tr>
                <th>Student Name</th>
                <th>Roll Number</th>
                <th>Category</th>
                <th>Description</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {complaints
                .filter(
                  (item) =>
                    filter === "All" || item.status === filter
                )
                .filter(
                  (item) =>
                    (item.studentName || "")
                      .toLowerCase()
                      .includes(search.toLowerCase()) ||
                    (item.rollNumber || "")
                      .toLowerCase()
                      .includes(search.toLowerCase())
                )
                .map((item) => (
                  <tr key={item._id}>
                    <td>{item.studentName}</td>
                    <td>{item.rollNumber}</td>
                    <td>{item.category}</td>
                    <td>{item.description}</td>

                    <td>
                      <span
                        className={`status-badge ${item.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>
                      <div className="table-actions">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            updateStatus(item._id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>

                        <button
                          className="delete-btn"
                          onClick={() => deleteComplaint(item._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Admin;



// import { useEffect, useState } from "react";

// import {
//   saveComplaints,
//   getComplaints,
//   saveComplaint,
//   deleteSavedComplaint,
//   addPendingAction,
// } from "./offlineDB";

// function Admin() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLogin, setIsLogin] = useState(false);

//   const [complaints, setComplaints] = useState([]);
//   const [filter, setFilter] = useState("All");
//   const [search, setSearch] = useState("");

//   const API = "http://localhost:8000/api/complaints";

//   // Check admin login
//   useEffect(() => {
//     if (sessionStorage.getItem("adminLogin") === "true") {
//       setIsLogin(true);
//     }
//   }, []);

//   // Admin Login
//   const login = (e) => {
//     e.preventDefault();

//     if (email === "admin@gmail.com" && password === "admin123") {
//       setIsLogin(true);
//       sessionStorage.setItem("adminLogin", "true");
//       alert("Login successful!");
//     } else {
//       alert("Wrong email or password");
//     }
//   };

//   // Admin Logout
//   const logout = () => {
//     setIsLogin(false);
//     sessionStorage.removeItem("adminLogin");
//     setEmail("");
//     setPassword("");
//   };

//   // Get complaints
//   const getAllComplaints = async () => {
//     try {
//       if (!navigator.onLine) {
//         throw new Error("Offline");
//       }

//       const response = await fetch(API);

//       if (!response.ok) {
//         throw new Error("Server error");
//       }

//       const data = await response.json();

//       await saveComplaints(data);

//       setComplaints(data);
//     } catch (error) {
//       // Load complaints from IndexedDB
//       const savedComplaints = await getComplaints();

//       setComplaints(savedComplaints);
//     }
//   };

//   useEffect(() => {
//     if (isLogin) {
//       getAllComplaints();
//     }
//   }, [isLogin]);

//   // Update status
//   const updateStatus = async (id, status) => {
//     const complaint = complaints.find(
//       (item) => item._id === id
//     );

//     if (!complaint) return;

//     const updatedComplaint = {
//       ...complaint,
//       status,
//     };

//     try {
//       if (!navigator.onLine) {
//         throw new Error("Offline");
//       }

//       const response = await fetch(`${API}/${id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ status }),
//       });

//       if (!response.ok) {
//         throw new Error("Server error");
//       }

//       await saveComplaint(updatedComplaint);

//       setComplaints((previous) =>
//         previous.map((item) =>
//           item._id === id ? updatedComplaint : item
//         )
//       );

//     } catch (error) {
//       // Update locally when offline
//       await saveComplaint(updatedComplaint);

//       await addPendingAction({
//         type: "UPDATE",
//         id,
//         status,
//       });

//       setComplaints((previous) =>
//         previous.map((item) =>
//           item._id === id ? updatedComplaint : item
//         )
//       );

//       alert("Status updated locally. It will sync later.");
//     }
//   };

//   // Delete complaint
//   const deleteComplaint = async (id) => {
//     if (!window.confirm("Are you sure you want to delete?")) {
//       return;
//     }

//     try {
//       if (!navigator.onLine) {
//         throw new Error("Offline");
//       }

//       const response = await fetch(`${API}/${id}`, {
//         method: "DELETE",
//       });

//       if (!response.ok) {
//         throw new Error("Server error");
//       }

//       await deleteSavedComplaint(id);

//       setComplaints((previous) =>
//         previous.filter((item) => item._id !== id)
//       );

//     } catch (error) {
//       // Delete locally when offline
//       await deleteSavedComplaint(id);

//       await addPendingAction({
//         type: "DELETE",
//         id,
//       });

//       setComplaints((previous) =>
//         previous.filter((item) => item._id !== id)
//       );

//       alert("Complaint deleted locally. It will sync later.");
//     }
//   };

//   // Admin Login Page
//   if (!isLogin) {
//     return (
//       <div className="admin-page">
//         <form className="admin-login" onSubmit={login}>
//           <h1>Admin Login</h1>

//           <input
//             type="email"
//             placeholder="Enter Email"
//             value={email}
//             autoComplete="off"
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />

//           <input
//             type="password"
//             placeholder="Enter Password"
//             autoComplete="new-password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           <button type="submit">Login</button>
//         </form>
//       </div>
//     );
//   }

//   // Admin Dashboard
//   return (
//     <div className="admin-page">
//       <div className="admin-header">
//         <h1>Admin Dashboard</h1>
//         <button onClick={logout}>Logout</button>
//       </div>

//       <h2>All Student Complaints</h2>

//       <div className="admin-summary">
//         <div>Total Complaints: {complaints.length}</div>

//         <div>
//           Pending:{" "}
//           {complaints.filter((item) => item.status === "Pending").length}
//         </div>

//         <div>
//           In Progress:{" "}
//           {complaints.filter((item) => item.status === "In Progress").length}
//         </div>

//         <div>
//           Resolved:{" "}
//           {complaints.filter((item) => item.status === "Resolved").length}
//         </div>
//       </div>

//       <div className="admin-controls">
//         <select
//           value={filter}
//           onChange={(e) => setFilter(e.target.value)}
//         >
//           <option value="All">All Complaints</option>
//           <option value="Pending">Pending</option>
//           <option value="In Progress">In Progress</option>
//           <option value="Resolved">Resolved</option>
//         </select>

//         <input
//           type="text"
//           placeholder="Search student name or roll number"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       <div className="complaints-list">
//         <div className="complaints-table-container">
//           <table className="complaints-table">
//             <thead>
//               <tr>
//                 <th>Student Name</th>
//                 <th>Roll Number</th>
//                 <th>Category</th>
//                 <th>Description</th>
//                 <th>Status</th>
//                 <th>Action</th>
//               </tr>
//             </thead>

//             <tbody>
//               {complaints
//                 .filter(
//                   (item) =>
//                     filter === "All" || item.status === filter
//                 )
//                 .filter(
//                   (item) =>
//                     (item.studentName || "")
//                       .toLowerCase()
//                       .includes(search.toLowerCase()) ||
//                     (item.rollNumber || "")
//                       .toLowerCase()
//                       .includes(search.toLowerCase())
//                 )
//                 .map((item) => (
//                   <tr key={item._id}>
//                     <td>{item.studentName}</td>
//                     <td>{item.rollNumber}</td>
//                     <td>{item.category}</td>
//                     <td>{item.description}</td>

//                     <td>
//                       <span
//                         className={`status-badge ${item.status
//                           .toLowerCase()
//                           .replace(" ", "-")}`}
//                       >
//                         {item.status}
//                       </span>
//                     </td>

//                     <td>
//                       <div className="table-actions">
//                         <select
//                           value={item.status}
//                           onChange={(e) =>
//                             updateStatus(item._id, e.target.value)
//                           }
//                         >
//                           <option value="Pending">Pending</option>
//                           <option value="In Progress">In Progress</option>
//                           <option value="Resolved">Resolved</option>
//                         </select>

//                         <button
//                           className="delete-btn"
//                           onClick={() => deleteComplaint(item._id)}
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Admin;