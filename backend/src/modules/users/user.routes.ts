import { Router } from "express";
import userController from "./user.controller";

const router = Router();

router.post("/profile", userController.getProfile);

export default router;
