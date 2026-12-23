import { useState } from "react";
import { useNavigate } from "react-router";

function StudentRegister() {
const navigate = useNavigate();

const [studentName, setStudentName] = useState("");
const [rollNumber, setRollNumber] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const register = async (e) => {
e.preventDefault();


try {
  const response = await fetch(

    // "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app/api/students/register",
"https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app/api/students/register",    {

      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        studentName,
        rollNumber,
        email,
        password,
      }),
    }
  );

  const data = await response.json();

  if (response.ok) {
    alert(data.message);

    localStorage.setItem("studentToken", data.token);
    localStorage.setItem("student", JSON.stringify(data.student));

    navigate("/dashboard");
  } else {
    alert(data.message);
  }
}  catch (error) {
  console.log("REGISTER FRONTEND ERROR:", error);
  alert(error.message);
}


};

return ( <div className="auth-page"> <form className="auth-card" onSubmit={register} autoComplete="off"> <h1>Student Registration</h1>


    <input
      type="text"
      placeholder="Student Name"
      value={studentName}
      onChange={(e) => setStudentName(e.target.value)}
      required
    />

    <input
      type="text"
      placeholder="College ID Number"
      value={rollNumber}
      onChange={(e) => setRollNumber(e.target.value)}
      required
    />

    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
    />

    <input
      type="password"
      placeholder="Password"
      autoComplete="new-password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      required
    />

    <button type="submit">Register</button>
  </form>
</div>


);
}

export default StudentRegister;






// import { useState } from "react";

// function StudentRegister() {
//   const [studentName, setStudentName] = useState("");
//   const [rollNumber, setRollNumber] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const register = async (e) => {
//     e.preventDefault();

//     const response = await fetch(
//       "http://localhost:8000/api/students/register",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           studentName,
//           rollNumber,
//           email,
//           password,
//         }),
//       }
//     );

//     const data = await response.json();

//     alert(data.message);

//     if (response.ok) {
//       setStudentName("");
//       setRollNumber("");
//       setEmail("");
//       setPassword("");
//     }
//   };

//   return (
//     <div className="auth-page">
//       <form className="auth-card" onSubmit={register}>
//         <h1>Student Registration</h1>

//         <input
//           type="text"
//           placeholder="Student Name"
//           value={studentName}
//           onChange={(e) => setStudentName(e.target.value)}
//           required
//         />

//         <input
//           type="text"
//           placeholder="college id number"
//           value={rollNumber}
//           onChange={(e) => setRollNumber(e.target.value)}
//           required
//         />

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           autoComplete="new-password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// }

// export default StudentRegister;