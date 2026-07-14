import { useState } from "react";
import api from "../services/api";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await api.post("/users/login", {
                email,
                password
            });

            alert(res.data.message);

            // Save JWT Token
            localStorage.setItem("token", res.data.token);

            // Save User Details
            localStorage.setItem("user", JSON.stringify(res.data.user));

            console.log(res.data);

        } catch (err) {

            if (err.response) {
                alert(err.response.data.message);
            } else {
                alert(err.message);
            }

        }

    };

    return (

        <div style={{ padding: "40px" }}>

            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

            </form>

        </div>

    );

}

export default Login;