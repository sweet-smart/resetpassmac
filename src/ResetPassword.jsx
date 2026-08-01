import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import PasswordStrengthIndicator from "./PasswordStrengthIndicator";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const { id, token } = useParams();

  axios.defaults.withCredentials = true;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    axios
      .post(`http://localhost:3001/reset-password/${id}/${token}`, { password })
      .then((res) => {
        if (res.data.Status === "Success") {
          setSuccess("Password updated successfully! Redirecting to login...");
          setTimeout(() => {
            navigate("/login");
          }, 2000);
        } else if (res.data.Status === "Error with token") {
          setError("This reset link has expired or is invalid.");
        } else {
          setError(res.data.Status || "Something went wrong.");
        }
      })
      .catch((err) => {
        console.log(err);
        setError("Server error. Please try again later.");
      });
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-secondary vh-100">
      <div className="bg-white p-4 rounded w-25">
        <h4 className="mb-3">Reset Password</h4>
        {error && (
          <div className="alert alert-danger py-2 rounded-0" role="alert">
            {error}
          </div>
        )}
        {success && (
          <div className="alert alert-success py-2 rounded-0" role="alert">
            {success}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label htmlFor="password">
              <strong>New Password</strong>
            </label>
            <input
              type="password"
              placeholder="Enter New Password"
              autoComplete="off"
              name="password"
              className="form-control rounded-0"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <PasswordStrengthIndicator password={password} />
          </div>
          <div className="mb-3">
            <label htmlFor="confirmPassword">
              <strong>Confirm Password</strong>
            </label>
            <input
              type="password"
              placeholder="Confirm New Password"
              autoComplete="off"
              name="confirmPassword"
              className="form-control rounded-0"
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-success w-100 rounded-0">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;