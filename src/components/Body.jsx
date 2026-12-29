import axios from "axios";
import { BASE_URL } from "../utils/constant";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../store/userSlice";

const Body = () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();
  console.log("User data from Redux store:", user);
  const dispatch = useDispatch();
  const fetchUser = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/profile/view`, {
        withCredentials: true,
      });
      console.log("User data:", response.data);
      dispatch(addUser(response.data.user)); // Dispatch the user data to Redux store
    } catch (error) {
      if (error.status === 401) {
        navigate("/login"); // Navigate to the profile page if user data is available
      }
      console.error("Error fetching user data:", error);
    }
  };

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
