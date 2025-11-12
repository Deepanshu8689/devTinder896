import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import toast, { Toaster } from "react-hot-toast";

const Login = () => {
  const [emailId, setEmailID] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [showOtpBox, setShowOtpBox] = useState(false);
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false)

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const signupHandler = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        {
          withCredentials: true,
        }
      );
      
      console.log(res.data);
      
      
      dispatch(addUser(res.data.user));
      toast.dismiss()
      navigate("/profile");
    } catch (err) {
      setError(err?.response?.data || "Something Went Wrong");
      console.error(err);
    }
  };

  const sendOtpHandler = async () => {
    try {
      // setLoading(true);
      toast.loading('Loading...');
      const res = await axios.post(
        BASE_URL + "/sendOTP",
        { emailId },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("OTP sent to your email");
        setShowOtpBox(true);
        toast.dismiss()
      }
    } catch (err) {
      setError(err?.response?.data || "Something Went Wrong");
      toast.error("Failed to send OTP");
    }
  };

  const verifyOtpHandler = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/verifyOTP",
        { emailId: emailId, enteredOTP: otp },
        { withCredentials: true }
      );

      if (res.data.success) {
        toast.success("OTP verified successfully");
        toast.loading("loading")
        signupHandler(); // Proceed with signup
      }

    } catch (err) {
      setError(err?.response?.data || "Invalid OTP");
      toast.error("Invalid OTP");
    }
  };

  const loginHandler = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        {
          withCredentials: true,
        }
      );
      dispatch(addUser(res.data));
      return navigate("/");
    } catch (err) {
      setError(err?.response?.data || "Something Went Wrong");
      console.log(err);
    }
  };

  return (
    <div className="mb-18">
      <div>
        <Toaster />
      </div>
      <div className="flex justify-center my-4">
        <div className="card bg-base-300 w-96 shadow-xl">
          <div className="card-body">
            <h2 className="card-title justify-center">
              {isLoginForm ? "Login" : "SignUp"}
            </h2>
            {/* -------  SingUp Form ------- */}
            {!isLoginForm && !showOtpBox && (
              <fieldset className="fieldset">
                <>
                  <legend className="fieldset-legend">First Name</legend>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="input"
                    placeholder="John"
                  />
                  <legend className="fieldset-legend">Last Name</legend>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="input"
                    placeholder="Snow"
                  />
                </>

                <legend className="fieldset-legend">Email ID</legend>
                <input
                  type="text"
                  value={emailId}
                  onChange={(e) => setEmailID(e.target.value)}
                  className="input"
                  placeholder="example@gmail.com"
                />
                <legend className="fieldset-legend">Password</legend>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  placeholder="*********"
                />
                {/* <p className="label">Optional</p> */}
              </fieldset>
            )}
            {/* ------ otp verification ------- */}
            {!isLoginForm && showOtpBox && (
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Enter OTP</legend>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="input"
                  placeholder="Enter OTP"
                />
              </fieldset>
            )}

            {/* ----- Login Form ----- */}
            {isLoginForm && (
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Email ID</legend>
                <input
                  type="text"
                  value={emailId}
                  onChange={(e) => setEmailID(e.target.value)}
                  className="input"
                  placeholder="example@gmail.com"
                />
                <legend className="fieldset-legend">Password</legend>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input"
                  placeholder="*********"
                />
              </fieldset>
            )}

            {error && (
              <div className="alert alert-error my-2 mr-4">{error.message}</div>
            )}

            <div className="card-actions justify-center my-4">
              {isLoginForm ? (
                <button className="btn btn-primary" onClick={loginHandler}>
                  Login
                </button>
              ) : !showOtpBox ? (
                <button className="btn btn-primary" onClick={sendOtpHandler}>
                  Send OTP
                </button>
              ) : (
                <button className="btn btn-primary" onClick={verifyOtpHandler}>
                  Verify OTP
                </button>
              )}
            </div>
            <div
              className="flex justify-center cursor-pointer"
              onClick={() => {
                setIsLoginForm((value) => !value);
                setShowOtpBox(false);
              }}
            >
              {isLoginForm
                ? "Don't have an account? Create One"
                : "Already have an account? Login"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
