import { useEffect } from "react";
import { BASE_URL } from "../utils/constant";
import axios from "axios";
import { addFeedData, setError } from "../store/feedSlice";
import { useDispatch, useSelector } from "react-redux";
import UserCard from "./UserCard";

const Feed = () => {
  const dispatch = useDispatch();
  const feedData = useSelector((state) => state.feed.data);
  console.log("Feed data in Feed component:", feedData); // Log the feed data for debugging
  const getFeed = async () => {
    if (feedData.length > 0) {
      return; // If feed data is already available, do not fetch again
    }
    try {
      const response = await axios.get(`${BASE_URL}/user/feed`, {
        withCredentials: true,
      });
      console.log("Feed data:", response.data.data);
      dispatch(addFeedData(response.data.data)); // Dispatch the feed data to Redux store
    } catch (error) {
      console.error("Error fetching feed:", error);
      setError(error.message);
    }
  };

  useEffect(() => {
    getFeed();
  }, []);
  return (
    feedData &&
    feedData[0] && (
      <div className="flex flex-col items-center gap-4 mt-4">
        <UserCard user={feedData[2]} />
      </div>
    )
  );
};

export default Feed;
