import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

import "../styles/Auth.css";

function Signup() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:5000/api/auth/signup",
                formData
            );

            alert(
                res.data.message
            );

            navigate("/");

        } catch (error) {

            if (error.response) {

                alert(
                    error.response.data.message
                );

            } else {

                alert(
                    "Unable to connect to server"
                );

            }
        }
    };

    return (

        <div className="auth-container">

            <div className="auth-card">

                <h1 className="auth-title">
                    TradePro
                </h1>

                <p className="auth-subtitle">
                    Create a New Account
                </p>

                <form
                    onSubmit={handleSubmit}
                >

                    <input
                        className="auth-input"
                        type="text"
                        name="username"
                        placeholder="Enter Username"
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="auth-input"
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="auth-input"
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        onChange={handleChange}
                        required
                    />

                    <button
                        className="auth-btn"
                        type="submit"
                    >
                        Register
                    </button>

                </form>

                <Link
                    className="auth-link"
                    to="/"
                >
                    Already have an account? Login
                </Link>

            </div>

        </div>

    );
}

export default Signup;