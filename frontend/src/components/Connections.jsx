import axios from "axios";
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";
import ConnectionCard from "./ConnectionCard";

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections);

  const Connections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnections(res.data.data));
    } catch (error) {}
  };

  useEffect(() => {
    Connections();
  }, []);

  if (!connections) return;
  if (connections.length === 0) return <h1 className="text-center my-10 text-2xl">No Connections Found !!</h1>;

  return (
    <div className="text-center my-10 ">
      <h1 className="text-3xl font-bold my-5">Connections</h1>
      <div className="mb-18 mt-10">
        {connections.map((connection) => {
          return <ConnectionCard user={connection} key={connection._id} />;
        })}
      </div>
    </div>
  );
};

export default Connections;
