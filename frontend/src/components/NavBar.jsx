import axios from "axios";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";
import toast, { Toaster } from "react-hot-toast";

const NavBar = () => {

  const user = useSelector((store) => store.user);
  // console.log(user);
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const logoutHandler = async () => {
    try {
      await axios.post(BASE_URL+"/logout", {} ,{
        withCredentials: true,
      })
      // toast.success("logout")
      dispatch(removeUser())
      return navigate("/login")

    } catch (error) {
      
    }
  }

  return (
    <div>
      <Toaster/>
    <div className="navbar bg-base-300 shadow-sm">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl"> 🧑‍💻devTinder</Link>
      </div>
      <div className="flex gap-2">
        {user && (<div className="dropdown dropdown-end mx-7 flex">
          <p className="btn btn-ghost text-lg">Welcome, {user.firstName}</p>
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost btn-circle avatar"
          >
            <div className="w-10 rounded-full">
              <img
                alt="user photo"
                src= {user.photoUrl}
              />
            </div>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link to="/profile" className="justify-between">
                Profile
                {/* <span className="badge">New</span> */}
              </Link>
            </li>
            <li>
              <Link to="/connections">Connections</Link>
            </li>
            <li>
              <Link to="/requests">Requests</Link>
            </li>
            <li>
              <a onClick={logoutHandler}>Logout</a>
            </li>
          </ul>
        </div>)}
      </div>
    </div>
    </div>
  );
};

export default NavBar;
