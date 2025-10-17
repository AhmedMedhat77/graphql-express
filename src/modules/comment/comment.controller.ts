import { Router } from "express";

import CommentService from "./comment.service";

const router = Router();

router.post("/", CommentService.createComment);

export default router;
