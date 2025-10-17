import { Router } from "express";
import * as validation from "./validation";
import { AuthService } from "./auth.service";
import { isValid } from "../../middleware/validation";
const router = Router();

router.post("/register", isValid(validation.validateRegister), AuthService.register);
router.post("/login", isValid(validation.validateLogin), AuthService.login);

export default router;
