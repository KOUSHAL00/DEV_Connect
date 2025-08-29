import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userslice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userdata = useSelector((store) => store.user);

  const fetchUser = useCallback(async () => {

    if(userdata) {
      return;
    }
    try {
      const response = await axios.get(BASE_URL + "/profile/view", {
        withCredentials: true,
      });

      console.log("API Response:", response.data.data);
      dispatch(addUser(response?.data?.data));

    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login");
      }
      console.log("Error:", error);
    }
  }, [dispatch, navigate]);

  // Run fetchUser once when component mounts
  useEffect(() => {
    fetchUser();
  }, []); 

  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};
export default Body;
