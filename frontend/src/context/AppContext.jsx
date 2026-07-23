import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContent = createContext();

export const AppContextProvider = ({ children }) => {
  axios.defaults.withCredentials=true;
  const backendurl = import.meta.env.VITE_BACKEND_URL;

  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null); // null initially
  const getAuthState = async () => {
    try {
      const { data } = await axios.post(`${backendurl}/api/auth/is-auth`);
      if (data.success) {
        setIsLoggedin(true);
        getUserData();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Failed to verify auth state");
    }
  };


  const getUserData = async () => {
    try {
      const { data } = await axios.get(`${backendurl}/api/user/data`, {
        withCredentials: true, // send cookies if using sessions
      });

      if (data.success) {
        setUserData(data.userData);
      } else {
        toast.error(error.message || "Failed to fetch user data");
      }
    } catch (error) {
      // safely handle errors
      toast.error(error.response?.data?.message || error.message || "Something went wrong");
      setUserData(null);
    }
  };
  
  useEffect(()=>{
    getAuthState();
  },[])

  const value = {
    backendurl,
    isLoggedin,
    setIsLoggedin,
    userData,
    setUserData,
    getUserData,
  };

  return <AppContent.Provider value={value}>{children}</AppContent.Provider>;
};