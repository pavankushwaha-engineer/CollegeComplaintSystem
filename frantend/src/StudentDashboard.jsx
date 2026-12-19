import { useEffect, useState } from "react";

import {
  saveComplaints,
  getComplaints,
  applyPendingActions,
} from "./offlineDB";

function StudentDashboard() {
  const student = JSON.parse(localStorage.getItem("student"));

  const [complaints, setComplaints] = useState([]);


  const API = "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app//api/complaints";

  // Get student's complaints
  const getMyComplaints = async () => {
    const token = localStorage.getItem("studentToken");

    try {
      const response = await fetch(API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Unable to fetch complaints");
      }

      const data = await response.json();

      // Apply locally saved pending changes
      const updatedData = await applyPendingActions(data);

      await saveComplaints(updatedData);

      setComplaints(updatedData);

    } catch (error) {
      console.log("Using saved complaints:", error.message);

      // Get complaints from IndexedDB
      const savedComplaints = await getComplaints();

      // Apply pending changes
      const updatedData = await applyPendingActions(savedComplaints);

      // Show only this student's complaints
      const myComplaints = updatedData.filter(
        (complaint) =>
          complaint.rollNumber === student?.rollNumber
      );

      setComplaints(myComplaints);
    }
  };

  useEffect(() => {
    getMyComplaints();

    // Refresh when browser comes online
    const handleOnline = () => {
      getMyComplaints();
    };

    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  // Student Logout
  const logout = () => {
    localStorage.removeItem("studentToken");
    localStorage.removeItem("student");

    window.location.href = "/login";
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>

        <h1>Student Dashboard</h1>

        <h2>Welcome, {student?.studentName}!</h2>

        <div className="student-details">
          <p>Name: {student?.studentName}</p>
          <p>Roll Number: {student?.rollNumber}</p>
          <p>Email: {student?.email}</p>
        </div>

        <h2>My Complaints</h2>

        {complaints.length === 0 ? (
          <p>No complaints submitted yet.</p>
        ) : (
          complaints.map((complaint) => (
            <div className="complaint-card" key={complaint._id}>
              <p>Category: {complaint.category}</p>

              <p>Description: {complaint.description}</p>

              <p>Status: {complaint.status}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;



// import { useEffect, useState } from "react";
// import { saveComplaints, getComplaints } from "./offlineDB";

// function StudentDashboard() {
//   const student = JSON.parse(localStorage.getItem("student"));
//   const [complaints, setComplaints] = useState([]);


//   // const API = "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app//api/complaints/my";
//   const API = "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app//api/complaints";
//   // Get student's complaints
//   const getMyComplaints = async () => {
//     const token = localStorage.getItem("studentToken");

//     try {
//       // Check internet connection
//       if (!navigator.onLine) {
//         throw new Error("Offline");
//       }

//       // Get complaints from MongoDB
//       const response = await fetch(
//         "http://localhost:8000/api/complaints/my",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       const data = await response.json();

//       if (response.ok) {
//         // Save complaints in IndexedDB
//         await saveComplaints(data);

//         // Show complaints
//         setComplaints(data);
//       } else {
//         alert(data.message);
//       }
//     } catch (error) {
//       // Get previously saved complaints from IndexedDB
//       const savedComplaints = await getComplaints();

//       // Show only the logged-in student's complaints
//       const myComplaints = savedComplaints.filter(
//         (complaint) =>
//           complaint.rollNumber === student?.rollNumber
//       );

//       setComplaints(myComplaints);
//     }
//   };

//   useEffect(() => {
//     getMyComplaints();
//   }, []);

//   const logout = () => {
//     localStorage.removeItem("studentToken");
//     localStorage.removeItem("student");
//     window.location.href = "/login";
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="dashboard-card">

//         <button className="logout-btn" onClick={logout}>
//           Logout
//         </button>

//         <h1>Student Dashboard</h1>

//         <h2>Welcome, {student?.studentName}!</h2>

//         <div className="student-details">
//           <p>Name: {student?.studentName}</p>
//           <p>Roll Number: {student?.rollNumber}</p>
//           <p>Email: {student?.email}</p>
//         </div>

//         <h2>My Complaints</h2>

//         {complaints.length === 0 ? (
//           <p>No complaints submitted yet.</p>
//         ) : (
//           complaints.map((complaint) => (
//             <div className="complaint-card" key={complaint._id}>
//               <p>Category: {complaint.category}</p>
//               <p>Description: {complaint.description}</p>
//               <p>Status: {complaint.status}</p>
//             </div>
//           ))
//         )}

//       </div>
//     </div>
//   );
// }

// export default StudentDashboard;