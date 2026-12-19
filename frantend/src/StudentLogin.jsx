import { useState } from "react";
import { useNavigate } from "react-router";

function StudentLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();

    const response = await fetch(
     // "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app/api/complaints";
      "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app/api/students/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      }
    );

    const data = await response.json();

    alert(data.message);

    if (response.ok) {
      localStorage.setItem("studentToken", data.token);
      localStorage.setItem("student", JSON.stringify(data.student));

      navigate("/dashboard");

      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={login}>
        <h1>Student Login</h1>

        <p>Welcome back! Login to your account.</p>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default StudentLogin;




// import { useState } from "react";
// import { useNavigate } from "react-router";

// function StudentLogin() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const login = async (e) => {
//     e.preventDefault();

//     const response = await fetch(

//       // "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app/api/students/login"
//      "https://college-complaint-system-k2lw-fq5sper5l-pavankushwaha-engineer.vercel.app/api/students/login"      ,
// 
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ email, password }),
//       }
//     );

//     const data = await response.json();

//     alert(data.message);

//     if (response.ok) {
//       localStorage.setItem("studentToken", data.token);
//       localStorage.setItem("student", JSON.stringify(data.student));

//       navigate("/dashboard");

//       setEmail("");
//       setPassword("");
//     }
//   };

//   return (
//     <div className="auth-page">
//       <form className="auth-card" onSubmit={login}>
//         <h1>Student Login</h1>

//         <p>Welcome back! Login to your account.</p>

//         <input
//           type="email"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Enter your password"
//           value={password}
//           autoComplete="new-password"
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// export default StudentLogin;