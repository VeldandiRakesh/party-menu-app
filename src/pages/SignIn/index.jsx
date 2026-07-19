import "./index.css";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
function SignIn() {
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();
  const token = localStorage.getItem("party_menu_token");

  if (token) {
    return <Navigate to="/" replace />;
  }
const handleSubmit = async (event) => {
  event.preventDefault();

  const userDetails = {
    email,
    password,
  };

  try {
    const response = await fetch(
      "https://serverless-api-teal.vercel.app/api/auth/signin",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userDetails),
      }
    );

    const data = await response.json();

    if (data.success) {
      localStorage.setItem(
        "party_menu_token",
        data.data.token
      );

      alert("Login Successful");

      navigate("/");
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
};

  return (
    <div className="signin-container">
      <div className="signin-card">
        <h1>Party Menu</h1>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Email</label>
           <input
                 type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
                 type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="signin-btn">
  Sign In
</button>
        </form>
      </div>
    </div>
  )
}

export default SignIn