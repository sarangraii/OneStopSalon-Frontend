// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./Login.css";


// const API_URL = 'https://onestopsalon-backend.onrender.com';

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [userType, setUserType] = useState("user");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [resendCooldown, setResendCooldown] = useState(0);
//   const [showResend, setShowResend] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     let interval;
//     if (resendCooldown > 0) {
//       interval = setInterval(() => {
//         setResendCooldown((prev) => prev - 1);
//       }, 1000);
//     }
//     return () => clearInterval(interval);
//   }, [resendCooldown]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);
    
//     try {
//       const response = await axios.post(`${API_URL}/api/auth/login`, {
//         email,
//         password,
//         type: userType,
//       });
      
//       localStorage.setItem("token", response.data.token);
//       localStorage.setItem("user", JSON.stringify(response.data.user));
      
//       navigate(response.data.user.type === "admin" ? "/admin/profile" : "/profile");
//     } catch (err) {
//       if (err.response?.data?.code === 'EMAIL_NOT_VERIFIED') {
//         setError('Email not verified. Please check your inbox.');
//         setShowResend(true);
//         setResendCooldown(60);
//       } else {
//         setError(err.response?.data?.message || "Login failed. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResendVerification = async () => {
//     try {
//       await axios.post(`$/api/auth/resend-verification`, { email });
//       setError("Verification email resent. Please check your inbox.");
//       setResendCooldown(60);
//       setShowResend(false);
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to resend verification email.");
//     }
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <div className="auth-header">
//           <h2>Login to Your Account</h2>
//           <p>Book your perfect salon experience</p>
//         </div>
        
//         <form onSubmit={handleSubmit}>
//           {error && (
//             <div className="error-message">
//               {error}
//               {showResend && (
//                 <button 
//                   type="button"
//                   onClick={handleResendVerification}
//                   disabled={resendCooldown > 0}
//                   className="resend-btn"
//                 >
//                   {resendCooldown > 0 
//                     ? `Resend in ${resendCooldown}s`
//                     : "Resend Verification Email"}
//                 </button>
//               )}
//             </div>
//           )}
          
//           <div className="form-group">
//             <label htmlFor="email">Email</label>
//             <input
//               type="email"
//               id="email"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>
          
//           <div className="form-group">
//             <label htmlFor="password">Password</label>
//             <input
//               type="password"
//               id="password"
//               placeholder="Enter your password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>
          
//           <div className="form-group">
//             <label htmlFor="userType">Login as</label>
//             <select
//               id="userType"
//               value={userType}
//               onChange={(e) => setUserType(e.target.value)}
//             >
//               <option value="user">User</option>
//               <option value="admin">Admin</option>
//             </select>
//           </div>
          
//           <button type="submit" className="submit-btn" disabled={loading}>
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>
        
//         <div className="auth-footer">
//           <p>
//             Don't have an account? <Link to="/register">Register Now</Link>
//           </p>
//           <p>
//             <Link to="/forgot-password">Forgot Password?</Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const API_URL = 'https://onestopsalon-backend.onrender.com';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("user");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [showResend, setShowResend] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Get redirect information from navigation state
  const from = location.state?.from || '/profile';
  const message = location.state?.message;

  useEffect(() => {
    let interval;
    if (resendCooldown > 0) {
      interval = setInterval(() => {
        setResendCooldown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendCooldown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    
    try {
      const response = await axios.post(`${API_URL}/api/auth/login`, {
        email,
        password,
        type: userType,
      });
      
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      
      // Redirect to the original destination or default page
      if (from.includes('/booking')) {
        // If coming from booking page, redirect back to booking
        navigate(from);
      } else {
        // Otherwise redirect to appropriate dashboard
        navigate(response.data.user.type === "admin" ? "/admin/profile" : "/profile");
      }
    } catch (err) {
      if (err.response?.data?.code === 'EMAIL_NOT_VERIFIED') {
        setError('Email not verified. Please check your inbox.');
        setShowResend(true);
        setResendCooldown(60);
      } else {
        setError(err.response?.data?.message || "Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    try {
      await axios.post(`${API_URL}/api/auth/resend-verification`, { email });
      setError("Verification email resent. Please check your inbox.");
      setResendCooldown(60);
      setShowResend(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to resend verification email.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Login to Your Account</h2>
          <p>Book your perfect salon experience</p>
          {/* Show message if redirected from booking */}
          {message && (
            <div style={{
              padding: '10px',
              backgroundColor: '#e7f3ff',
              borderLeft: '4px solid #007bff',
              marginTop: '10px',
              borderRadius: '3px'
            }}>
              <small style={{color: '#0066cc'}}>{message}</small>
            </div>
          )}
        </div>
        
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="error-message">
              {error}
              {showResend && (
                <button 
                  type="button"
                  onClick={handleResendVerification}
                  disabled={resendCooldown > 0}
                  className="resend-btn"
                >
                  {resendCooldown > 0 
                    ? `Resend in ${resendCooldown}s`
                    : "Resend Verification Email"}
                </button>
              )}
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="userType">Login as</label>
            <select
              id="userType"
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        
        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/register">Register Now</Link>
          </p>
          <p>
            <Link to="/forgot-password">Forgot Password?</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;