import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import EmailVerify from "./pages/EmailVerify.jsx";
import Career from "./pages/Career.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import CareerDetail from "./pages/CareerDetail.jsx";
import FeatureDetail from "./pages/FeatureDetail.jsx"
import { ToastContainer } from "react-toastify";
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
        <Route path="/feature/:slug" element={<FeatureDetail />} />
      </Routes>
    </>
  );
};

export default App;
