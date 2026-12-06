import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'
import "../css/Login.css"
import { useState } from "react";


function Logmax() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [location, setLocation] = useState("");

  const handleChange = async (e) => {
    e.preventDefault();

    const customerData = {
      name,
      email,
      password,
      phoneNumber,
      location,
    };

    try {
      const response = await fetch("http://localhost:4000/api/customers",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials:"include",
          body: JSON.stringify(customerData),
        });

      const data = await response.json();
      if (!response.ok) {
        alert(data.message);
        console.log("Saved customer:", data.customer);
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Failed to connect:", error);
      alert("Cannot reach server. Make sure server.js is running.");
    };

  };

    return (
      <>
        <div className="hyper">
          <img src="public/image/jm.png" alt="" width="65" height="65" /> <br />
        </div>

        <div className="mall">
          <h2>Welcome to Jumia</h2>
        </div>

        <div className="log">
          <h3>SignUp with your email address</h3>
        </div>

        <form onSubmit={handleChange}>
          <div className="inut-group">
            <label htmlFor="name">Name</label>
            <input
              // id="name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)} required />
          </div>


          <div className="inut-group">
            <label htmlFor="email">Email Address</label>
            <input
              // id="email"
              type="email"
              placeholder="asiedu@gmail.com"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              } required />
          </div>

          <div className="inut-group">
            <label htmlFor="password">Password</label>
            <input
              // id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="inut-group">
            <label htmlFor="phoneNumber">Phone Number</label>
            <input
              // id="phone"
              type="tel"
              placeholder="+233556966515"
              value={phoneNumber}
              onChange={(e) =>
                setPhoneNumber(e.target.value)
              }
              required
            />
          </div>
          <div className="inut-group">
            <label htmlFor="location">Location</label>
            <input
              // id="location"
              type="text"
              placeholder="Enter your location"
              value={location}
              onChange={(e) =>
                setLocation(e.target.value)
              }
              required
            />
          </div>

          <div className="form-button">
            <button type="submit"
              className="sign-button">
              Sign In
            </button>

            <Link to="/"><button type="button"
              className="close-buttom"
            >
              close
            </button></Link>


          </div>

        <div className="ins">
          <button type=""><h3>Continue</h3></button>
        </div>

        <div className="line">
          <p>or log in with</p>

        </div>

        <div className="book">
          <li><img src="public/image/facebook (1).svg" alt="" width="40" height="40" /> </li>
          <div className="shift">
            <li><img src="public/image/google.svg" alt="" width="40" height="40" /></li>
          </div>
        </div>

        <div className="nine">
          <h5>By continue youb agree to Jumia's </h5>
        </div>
        <div className="bin">
          <h5>Terms and Conditions</h5>
        </div>

        <div className="cons">
          <p> Need help? Visit our Help Center or contact us on 03027789012 </p>
        </div>

        <div className="toms">
          <li><img src="public/image/logo.png" alt="" width="90" height="15" /></li>

        </div>
    </form>


      </>
    )
};

export default Logmax;