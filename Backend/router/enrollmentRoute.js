import express from "express";
import { createOrder, verifyPayment, getMyCourses, fetchcount, fetchcountins } from "../controller/enrollmentController.js";

const router = express.Router();

router.post("/create-order", createOrder);
router.post("/verify-payment", verifyPayment);
router.get("/mycourses", getMyCourses);
router.get("/fetchcount", fetchcount);
router.get("/fetchcountins", fetchcountins);
export default router;