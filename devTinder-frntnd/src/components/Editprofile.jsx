import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import UserCard from "./Usercard";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userslice";

const EditProfile = ({ user }) => {
  const dispatch = useDispatch();

  // Initialize state with user data
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [age, setAge] = useState(user?.age || "");
  const [gender, setGender] = useState(user?.gender || "");
  const [about, setAbout] = useState(user?.about || "");
  const [photourl, setPhotourl] = useState(user?.photourl || "");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Sync state when user data updates
  useEffect(() => {
    setFirstName(user?.firstName || "");
    setLastName(user?.lastName || "");
    setAge(user?.age || "");
    setGender(user?.gender || "");
    setAbout(user?.about || "");
    setPhotourl(user?.photourl || "");
  }, [user]);

  // Save Profile Updates
  const saveProfile = async () => {
    try {
      setIsLoading(true);
      setError("");

      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, age, gender, about, photourl },
        { withCredentials: true }
      );

     
      dispatch(addUser(res?.data?.data));

      console.log("Profile updated successfully!");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
      setError(
        error.response?.data ||
          error.message ||
          "An error occurred while saving the profile"
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) return <div>Loading...</div>; // Loading indicator

  return (
    <div className="flex justify-center my-10">
      <div className="card bg-base-100 w-96 shadow-xl mx-10">
        <div className="card-body">
          <h2 className="card-title">Edit Profile</h2>

          <label className="input input-bordered flex items-center gap-2">
            <span>First Name</span>
            <input
              type="text"
              className="grow"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>

          <label className="input input-bordered flex items-center gap-2">
            <span>Last Name</span>
            <input
              type="text"
              className="grow"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </label>

          <label className="input input-bordered flex items-center gap-2">
            <span>Age</span>
            <input
              type="text"
              className="grow"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </label>

          <label className="input input-bordered flex items-center gap-2">
            <span>Gender</span>
            <select
              className="grow"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="others">Others</option>
            </select>
          </label>

          <label className="input input-bordered flex items-center gap-2">
            <span>About</span>
            <textarea
              className="grow"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
            />
          </label>

          <label className="input input-bordered flex items-center gap-2">
            <span>Photo URL</span>
            <input
              type="text"
              className="grow"
              value={photourl}
              onChange={(e) => setPhotourl(e.target.value)}
            />
          </label>

          <button
            className={`btn btn-primary w-full ${isLoading ? "loading" : ""}`}
            onClick={saveProfile}
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save Changes"}
          </button>

          {error && (
            <div className="alert alert-error">
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {/* Display Updated User Data in UserCard */}
      <UserCard
        user={{ firstName, lastName, age, gender, about, photourl }}
      />

      {showToast && (
        <div className="toast toast-top toast-end">
          <div className="alert alert-success">
            <span>Profile updated successfully!</span>
          </div>
        </div>
      )}
    </div>
  );
};

EditProfile.propTypes = {
  user: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    age: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    gender: PropTypes.string,
    about: PropTypes.string,
    photourl: PropTypes.string,
  }).isRequired,
};

export default EditProfile;
