import express from "express";
import { register,login,logout,sendVerifyOtp,verifyEmail,isAuthenticated,sendResetOtp,resetPassword,verifyResetOtp } from "../controllers/Authcontroller.js";
import userAuth from "../middleware/userAuth.js";

const router=express.Router();


router.post("/Register",register);
router.post("/Login",login);
router.post("/Logout",logout);
router.post("/send-verify-otp",userAuth, sendVerifyOtp);
router.post("/verify-account",userAuth,verifyEmail);
router.post("/isAuthenticated",isAuthenticated);
router.post("/send-reset-otp",sendResetOtp);
router.post("/reset-password",resetPassword)
router.post("/verify-reset-otp",verifyResetOtp);
export default router;
