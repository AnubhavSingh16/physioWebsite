import express from "express";
import { deletePatient, patients, searchPatient, updatePatient } from "../controllers/patient.controllers.js";

const router = express.Router();

router.get("/get-patients", patients);
router.post("/search-patients", searchPatient);
router.delete("/delete-patient/:id", deletePatient);
router.put("/update-patient/:id", updatePatient);

export default router;
