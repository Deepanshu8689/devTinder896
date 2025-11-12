import React, { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import toast, { Toaster } from "react-hot-toast";

const EditProfile = ({ user }) => {
  // const {firstName, lastName, age, gender, about, photoUrl} = user

  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age || "");
  const [about, setAbout] = useState(user.about || "");
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [gender, setGender] = useState(user.gender || "");
  const dispatch = useDispatch();

  const [error, setError] = useState("");

  const saveProfiile = async () => {
    try {
      setError("");
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, age, gender, about, photoUrl },
        {
          withCredentials: true,
        }
      );
      toast.success("Profile Saved");
      dispatch(addUser(res?.data?.data));
    } catch (err) {
      setError(err.response.data);
      // toast.error(err.response.data)
      console.log(err);
    }
  };

  return (
    <div>
      <div>
        <Toaster />
      </div>
      <div className="flex my-4 justify-center ">
        <div className="flex justify-center mx-10 mb-18">
          <div className="card bg-base-300 w-96 shadow-xl">
            <div className="card-body">
              <h2 className="card-title justify-center">Edit Profile</h2>
              <div>
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">First Name</legend>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="input"
                    placeholder="example"
                  />
                  <legend className="fieldset-legend">Last Name</legend>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="input"
                    placeholder="Saini"
                  />
                  <legend className="fieldset-legend">Age</legend>
                  <input
                    type="text"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="input"
                    placeholder="21"
                  />
                  <legend className="fieldset-legend">Gender</legend>
                  <div className="dropdown dropdown-hover">
                    <div tabIndex={0} role="button" className="btn m-1">
                      {gender || "Select Gender"}
                    </div>
                    <ul
                      tabIndex={0}
                      className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
                    >
                      <li>
                        <a onClick={() => setGender("Male")}>Male</a>
                      </li>
                      <li>
                        <a onClick={() => setGender("Female")}>Female</a>
                      </li>
                      <li>
                        <a onClick={() => setGender("Others")}>Others</a>
                      </li>
                    </ul>
                  </div>
                  <legend className="fieldset-legend">About</legend>
                  <input
                    type="text"
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    className="input"
                    placeholder="This is my default about"
                  />
                  <legend className="fieldset-legend">photoUrl</legend>
                  <input
                    type="text"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    className="input"
                    placeholder="xyz"
                  />
                  {/* <p className="label">Optional</p> */}
                </fieldset>
              </div>
              {error && (
                <div className="alert alert-error my-2 mr-4">
                  {error.message}
                </div>
              )}
              <div className="card-actions justify-center my-4">
                <button className="btn btn-primary" onClick={saveProfiile}>
                  Save Profile
                </button>
              </div>
            </div>
          </div>
        </div>
        <UserCard
          user={{ firstName, lastName, age, gender, about, photoUrl }}
        />
      </div>
    </div>
  );
};

export default EditProfile;
