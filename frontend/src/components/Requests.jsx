import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequests } from "../utils/requestSlice";
import { Toaster } from "react-hot-toast";
import ConnectionCard from "./ConnectionCard";
import RequestCard from "./RequestCard";

const Requests = () => {
  const requests = useSelector((store) => store.requests);
  const dispatch = useDispatch();
  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/receivedRequest", {
        withCredentials: true,
      });
      dispatch(addRequests(res.data.data));
    } catch (error) {}
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (!requests) return;
  if (requests.length === 0) return <h1 className="text-center my-10 text-2xl">No Request Found !!</h1>;

  return (
    <div>
      <div><Toaster/></div>
      <div className="text-center my-10 ">
        <h1 className="text-3xl font-bold my-5">Requests</h1>
        <div className="mb-18 mt-10">
          {requests.map((request) => {
            return <RequestCard user={request.fromUserID} requestID={request._id} key={request._id} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default Requests;
