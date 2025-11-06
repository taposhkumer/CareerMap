import React, { useContext, useEffect } from "react";
import { AppContent } from "./AppContext"; // ✅ fixed path

const DebugContext = () => {
  const { backendurl, isLoggedin, userData } = useContext(AppContent);

  useEffect(() => {
    console.log("=== AppContext Debug ===");
    console.log("Backend URL:", backendurl);
    console.log("Is Logged In:", isLoggedin);
    console.log("User Data:", userData);
    console.log("=======================");
  }, [backendurl, isLoggedin, userData]);

  return null; 
};

export default DebugContext;
