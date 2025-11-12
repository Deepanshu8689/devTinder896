import axios from "axios";
import React from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeRequest } from "../utils/requestSlice";

const RequestCard = ({ user, requestID }) => {
  const { firstName, lastName, photoUrl, about, age, gender } = user;
  const dispatch = useDispatch();

  const reviewRequest = async (status, _id) => {
    try {
      const res = await axios.post(
        `${BASE_URL}/request/review/${status}/${_id}`,
        {},
        { withCredentials: true }
      );
        dispatch(removeRequest(_id))
    } catch (error) {}
  };

  return (
    <div className="flex justify-center items-center my-4">
      <div className="w-82 h-65 bg-base-200 rounded-2xl p-4 flex flex-col items-center text-center">
        {/* Profile Image */}
        <img
          className="w-20 h-20 object-cover rounded-full border-4 border-base-300 shadow-md"
          src={photoUrl}
          alt={`${firstName} ${lastName}`}
        />

        {/* Name */}
        <h2 className="mt-3 text-lg font-bold text-base-content">
          {firstName + " " + lastName}
        </h2>

        {/* Age & Gender */}
        {age && gender && (
          <p className="text-sm text-base-content opacity-70 mt-1">
            {age}, {gender}
          </p>
        )}

        {/* About Section */}
        <p className="text-xs text-base-content opacity-80 mt-3 mb-5 line-clamp-4">
          {about}
        </p>

        {/* Action Button */}
        <div className="card-actions justify-center my-2">
          <button
            className="btn btn-primary"
            onClick={()=>reviewRequest("rejected", requestID)}
          >
            Reject
          </button>
          <button
            className="btn btn-secondary"
            onClick={()=>reviewRequest("accepted", requestID)}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default RequestCard;
