import Editprofile from "./Editprofile";
import { useSelector } from "react-redux";

const Profile = () => {
  const userProfile = useSelector((store) => store.user);

console.log("from reduxstore",userProfile);

  if (!userProfile) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Editprofile user={userProfile} />
    </div>
  );
};

export default Profile;
