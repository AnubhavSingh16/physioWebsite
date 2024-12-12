import express from "express";
import { inquiryForm } from "../controllers/inquiry.controller.js";

const router = express.Router();

router.post("/create-inquiry", inquiryForm);

export default router;
