import { useState } from "react";

function TrackComplaint() {
  const [rollNumber, setRollNumber] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [searched, setSearched] = useState(false);

  // const API = "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app//api/complaints";
const API = "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app//api/complaints";
  const trackComplaint = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(API);
      const data = await response.json();

      const result = data.filter(
        (item) =>
          (item.rollNumber || "").toLowerCase() ===
          rollNumber.trim().toLowerCase()
      );

      setComplaints(result);
      setSearched(true);
    } catch (error) {
      alert("Server connection failed");
    }
  };

  return (
    <div className="track-page">
      <h1>Track Your Complaint</h1>
      <p>Enter your roll number to check your complaint status.</p>

      <form className="track-form" onSubmit={trackComplaint}>
        <input
          type="text"
          placeholder="enter your college id"
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
          required
        />

        <button type="submit">Track Complaint</button>
      </form>

      {searched && (
        complaints.length > 0 ? (
          complaints.map((item) => (
            <div className="track-card" key={item._id}>
              <h3>{item.category}</h3>

              <p><strong>Student Name:</strong> {item.studentName}</p>
              <p><strong>Roll Number:</strong> {item.rollNumber}</p>
              <p><strong>Description:</strong> {item.description}</p>
              <p><strong>Status:</strong> {item.status}</p>
            </div>
          ))
        ) : (
          <p className="no-complaint">No complaint found.</p>
        )
      )}
    </div>
  );
}

export default TrackComplaint;