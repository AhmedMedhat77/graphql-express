import { Router } from "express";
import postService from "./post.service";

const router = Router();

router.post("/", postService.createPost);
export default router;
