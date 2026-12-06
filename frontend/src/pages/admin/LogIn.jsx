import { useState } from "react";
import { createPortal } from "react-dom";
import "../../css/logings.css";


function LogIn(props) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button className="login-button"
                onClick={() => setIsOpen(true)}>

                Login

            </button>
            <LoginPortal isOpen={isOpen}
                onClose={() => setIsOpen(false)}>

                {props.children}
            </LoginPortal>
        </>
    );
}

function LoginPortal({ isOpen, onClose }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    

    if (!isOpen) return null;
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (email.trim() === "" || password === "") {
            alert("All Field Required");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            alert("Invalid email");
            return;
        }

        const response = await fetch(
            "http://localhost:4000/api/login",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    email: email.trim(),
                    password
                })
            }
        );

        if (!response.ok) {
            alert("Login failed");
            return;
        }

        alert("Login Successfull");

        onClose();
    };

    return createPortal(
        <div className="login-overlay"
            onClick={onClose}>
            <div className="login-model"
                onClick={(e) => e.stopPropagation()}>

                <form onSubmit={handleSubmit}>
                 
                    <div className="input-group">
                        <label htmlFor="email">Email Address</label>
                        <input                         
                            type="email"
                            placeholder="asiedu@gmail.com"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            } required />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>


                    <div className="form-buttons">
                        <button type="submit"
                            className="signin-button">
                            Sign In
                        </button>

                        <button type="button"
                            className="close-button"
                            onClick={onClose}>
                            close
                        </button>
                    </div>

                </form>
            </div>
        </div>,
        document.body
    );
}


export default LogIn;