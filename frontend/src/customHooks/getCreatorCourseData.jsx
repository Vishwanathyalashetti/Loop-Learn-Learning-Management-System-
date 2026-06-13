import React, { useEffect } from 'react';
import { serverUrl } from '../App.jsx';
import axios from 'axios';
import { setCreatorCourseData } from '../redux/courseSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const useGetCreatorCourseData = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    const getCreatorData = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/course/getcreatorcourses`,
          { withCredentials: true }
        );

        dispatch(setCreatorCourseData(result.data));
        console.log("Creator Courses:", result.data);
      } catch (error) {
        console.error("Error fetching creator courses:", error);
        // More robust error handling:
        if (error.response && error.response.data && error.response.data.message) {
          toast.error(error.response.data.message);
        } else {
          toast.error("Something went wrong while fetching creator courses");
        }
      }
    };

    // Only call if userData is available / user is logged in
    if (userData) {
      getCreatorData();
    }
  }, [dispatch, userData]);

  // You don’t need to return JSX because this is a hook
};

export default useGetCreatorCourseData;
