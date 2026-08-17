import express from "express";
import authController from "../controller/auth.controller.js";

const router = express.Router();

router.post("/register", authController.register);

router.get("/login", authController.login);

router.get("/:merchantId", authController.getMerchant);

export default router;