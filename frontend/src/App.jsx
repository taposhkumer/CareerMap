import { Routes, Route } from "react-router-dom";
import Home from "./pages/HomePage.jsx";
import Login from "./pages/LoginPage.jsx";
import EmailVerify from "./pages/EmailVerifyPage.jsx";
import Career from "./pages/CareerPage.jsx";
import ResetPassword from "./pages/ResetPasswordPage.jsx";
import CareerDetail from "./pages/CareerDetailPage.jsx";
import FeatureDetail from "./pages/FeatureDetailPage.jsx";
import Resume from "./pages/ResumePage.jsx"; // ⬅ Correct import (capital R)
import Mentorship from "./pages/MentorshipPage.jsx"; // ⬅ Correct import (capital M)
import Profile from "./pages/OnlineProfilePage.jsx"; // ⬅ Correct import (capital P)
import Recommendation from "./pages/RecommendationPage.jsx";
import Analytics from "./pages/analyticsPage.jsx";
import { ToastContainer } from "react-toastify";
import Job from "./pages/jobPage.jsx"; // ⬅ Correct import (capital J)

import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/email-verify" element={<EmailVerify />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/career-page" element={<Career />} /> 
        <Route path="/career/:id" element={<CareerDetail />} />
        <Route path="/feature/resume" element={<Resume />} />
        <Route path="/feature/mentorship" element={<Mentorship />} />
        <Route path="/feature/profile" element={<Profile />} />
        <Route path="/career/recommendation" element={<Recommendation />} />
        <Route path="/career/analytics" element={<Analytics />} />

        {/* Dynamic Feature Route (optional) */}
        {/* <Route path="/feature/:slug" element={<FeatureDetail />} /> */}

        {/* FIXED Job & Internship Listings Feature Page */}
        <Route 
          path="/feature/job-and-internship-listings" 
          element={<Job />} 
        />
      </Routes>
    </>
  );
};

export default App;
