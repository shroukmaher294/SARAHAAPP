import { Router } from "express";
import * as userService from "./services/user.service.js";
import { authentication,authorization } from "../../middleware/auth.middleware.js";

const router = Router();

router.get("/profile", authentication, authorization(['user','admin']), userService.getUserProfile);

export default router;
