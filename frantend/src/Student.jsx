
import { useState } from "react";

function Student() {
const [category, setCategory] = useState("");
const [description, setDescription] = useState("");



const API = "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app//api/complaints"; 


const submitComplaint = async (e) => {
e.preventDefault();


const token = localStorage.getItem("studentToken");

if (!token) {
  alert("Please login first");
  return;
}

try {
  const response = await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      category,
      description,
    }),
  });

  const data = await response.json();

  if (response.ok) {
    alert("Complaint submitted successfully!");
    setCategory("");
    setDescription("");
  } else {
    alert(data.message);
  }
} catch (error) {
  alert("Internet or server connection is required to submit a complaint.");
}


};

return ( <div className="student-page"> <div className="student-form-container"> <h1>College Complaint System</h1> <p>Your Voice Matters! Share your concerns and help us make our college better.</p>


    <form className="student-form" onSubmit={submitComplaint}>
      <h2>Submit Your Complaint</h2>

      <label>Select Complaint Category</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      >
        <option value="">Select Category</option>
        <option value="Classroom">Classroom</option>
        <option value="Hostel">Hostel</option>
        <option value="Library">Library</option>
        <option value="Other">Other</option>
      </select>

      <label>Describe Your Complaint</label>
      <textarea
        placeholder="write your complaint here..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <button type="submit">Submit Complaint</button>
    </form>
  </div>
</div>


);
}

export default Student;
