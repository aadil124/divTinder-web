import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constant";
import axios from "axios";
import { addFeedData, setError } from "../store/feedSlice";
import { useDispatch, useSelector } from "react-redux";

const Feed = () => {
  const dispatch = useDispatch();
  const feedData = useSelector((state) => state.feed.data);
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
  return <div>Feed</div>;
};

export default Feed;
