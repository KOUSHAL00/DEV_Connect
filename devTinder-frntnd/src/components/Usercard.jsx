import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedslice";
import { useState } from "react";

const UserCard = ({ user, onUserRemoved }) => {
  
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  // Destructure with default values to prevent undefined errors
  const {
    _id = "",
    firstName = "",
    lastName = "",
    photourl = "",
    age,
    gender,
    about = "",
  } = user || {};

  const handleSendRequest = async (status, userId) => {
    if (!userId) return;

    setIsLoading(true);
    try {
      const res = await axios.post(
        `${BASE_URL}/request/send/${status}/${userId}`,
        {},
        { withCredentials: true }
      );

      if (res.data) {
        dispatch(removeUserFromFeed(userId));
        onUserRemoved(userId); // Update UI
      }
    } catch (err) {
      console.error("Error sending request:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="card bg-base-300 w-96 shadow-xl">
      <figure>
        <img src={photourl} alt={`${firstName} ${lastName}`} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {firstName} {lastName}
        </h2>
        {age && gender && (
          <p>
            {age}, {gender}
          </p>
        )}
        <p>{about}</p>
        <div className="card-actions justify-center my-4">
          <button
            className="btn btn-primary"
            onClick={() => handleSendRequest("ignored", _id)}
            disabled={isLoading}
          >
            {isLoading ? "Processing..." : "Ignore"}
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => handleSendRequest("interested", _id)}
            disabled={isLoading}
          >
            {isLoading ? "Processing..." : "Interested"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
