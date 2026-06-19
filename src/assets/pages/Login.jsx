import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";

const loginSchema = z.object({
    email: z
        .string()
        .min(1, "Email is required")
        .email("Please enter a valid email"),

    password: z
        .string()
        .min(1, "Password is required"),
});

function Login({ user, isSignedUp }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        const result = loginSchema.safeParse({
            email,
            password,
        });

        if (!result.success) {
            const fieldErrors = {};

            result.error.errors.forEach((err) => {
                fieldErrors[err.path[0]] =
                    err.message;
            });

            setErrors(fieldErrors);
            return;
        }

        setErrors({});

        if (!isSignedUp) {
            setMessage("Please signup first");
            return;
        }

        if (
            email === user.email &&
            password === user.password
        ) {
            setMessage("Login Successful");

            setTimeout(() => {
                navigate("/home");
            }, 1000);
        } else {
            setMessage(
                "Invalid Email or Password"
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h1>Login</h1>

                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />

                    {errors.email && (
                        <p
                            style={{
                                color: "red",
                                fontSize: "14px",
                            }}
                        >
                            {errors.email}
                        </p>
                    )}

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(
                                e.target.value
                            )
                        }
                    />

                    {errors.password && (
                        <p
                            style={{
                                color: "red",
                                fontSize: "14px",
                            }}
                        >
                            {errors.password}
                        </p>
                    )}

                    <button type="submit">
                        Login
                    </button>
                </form>

                <p>{message}</p>

                <Link to="/signup">
                    Don't have an account?
                    Signup
                </Link>
            </div>
        </div>
    );
}

export default Login;