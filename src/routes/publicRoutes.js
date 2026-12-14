// src/routes/publicRoutes.js
import { Router } from "express";
import {
  getPublicIdCard,
  getPublicCohorts,
} from "../controllers/publicController.js";

const router = Router();

router.get("/id-card/:admissionNumber", getPublicIdCard);
router.get("/cohorts", getPublicCohorts);

export default router;
