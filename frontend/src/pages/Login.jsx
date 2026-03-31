import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async () => {
        const res = await fetch("http://localhost:5000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.userId) {
            //  store userId
            localStorage.setItem("userId", data.userId);

            // go to home page
            navigate("/home");
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <div>
            <h1 className="login-title">TO DO LIST APP</h1>

            <div className="login-container">
                <h2>Login page</h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <br></br>
                <br></br>
                <input
                    type="password"
                    placeholder="Enter Password"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <br></br>
                <br></br>
                <br></br>
                <button onClick={handleLogin}>Login</button>
                <hr></hr>
                <p>
                    Don't have an account?{" "}
                    <span onClick={() => navigate("/register")} style={{ color: "blue", cursor: "pointer", textDecoration: "underline" }}>
                        Register
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Login;