import React, { useState } from "react";
import api from "../services/api";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            const response = await api.post("/users/login", {
                username,
                password
            });

            if (response.data === "Login Successful") {
                window.location.href = "/dashboard";
            } 
            else {
                alert("Invalid Username or Password");
            }

        } catch (error) {

            alert("Login Failed");

        }

    };

    return (

        <div style={{ textAlign: "center", marginTop: "100px" }}>

            <h1>Smart ERP</h1>

            <h2>Login</h2>

            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e)=>setUsername(e.target.value)}
            />

            <br/><br/>

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
            />

            <br/><br/>

            <button onClick={handleLogin}>
                Login
            </button>

        </div>

    );

}

export default Login;