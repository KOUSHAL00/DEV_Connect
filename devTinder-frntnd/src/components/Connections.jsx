import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { useEffect, useState } from "react";
import { addConnection } from "../utils/connectionslice";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();
  const [error, setError] = useState("");

  const fetchConnections = async () => {
    
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      console.log(res.data.data);
      dispatch(addConnection(res?.data?.data));
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Something went wrong!");
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  return (
    <div className="text-center my-10">
      <h1 className="font-bold text-white text-3xl">Connections</h1>

      {/* Scrollable Container with Hidden Scrollbar */}
      <div
        className="max-h-[70vh] overflow-y-auto p-4 bg-gray-800 rounded-lg w-3/4 mx-auto shadow-lg custom-scrollbar"
      >
        {connections?.length === 0 ? (
          <h1 className="text-red-400">No Connections</h1>
        ) : (
          connections?.map((connection) => {
            const { _id, firstName, lastName, photourl, age, gender, about } = connection;

            return (
              <div key={_id} className="flex justify-between m-4 p-4 rounded-lg bg-base-300 shadow-md">
                <div className="flex ">
                <img alt="photo" className="w-20 h-20 rounded-full object-cover" src={photourl} />
                <div className="text-left mx-4">
                  <h2 className="font-bold text-xl">{firstName + " " + lastName}</h2>
                  {age && gender && <p>{age + ", " + gender}</p>}
                  <p>{about}</p>
                  
                </div>
                </div>
                <Link to={"/chat/"+ _id}><button className="btn btn-primary mt-2">Chat</button></Link>
              </div>
            );
          })
        )}
      </div>

      {error && <h1 className="text-red-500 mt-4">{error}</h1>}
    </div>
  );
};

export default Connections;
