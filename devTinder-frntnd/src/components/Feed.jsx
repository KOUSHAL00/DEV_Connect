import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { addFeed, removeUserFromFeed } from "../utils/feedslice";
import UserCard from "./UserCard";

const Feed = () => {

  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed); // Redux store

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getFeed = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await axios.get(`${BASE_URL}/feed`, { withCredentials: true });

      console.log("Feed API response:", response.data); // Log API response

      if (response.data && Array.isArray(response.data.data)) {
        
        dispatch(addFeed(response.data.data));
      } else {
        dispatch(addFeed([]));
      }
    } catch (error) {
      console.error("Feed error:", error);
      setError(error?.message || "Failed to load feed");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);

  const handleRemoveUser = (userId) => {
    dispatch(removeUserFromFeed(userId));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="text-xl">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-500">
        {error}
      </div>
    );
  }

  console.log("Redux feed state:", feed); // Log Redux state

  if (!feed || feed.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <span className="text-red-400 text-3xl">No new users found.</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <UserCard user={feed[0]} onUserRemoved={handleRemoveUser} />
    </div>
  );
};

export default Feed;
