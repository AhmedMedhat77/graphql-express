import { model } from "mongoose";
import { commentSchema } from "./comment.schema";

export const CommentModel = model("Comment", commentSchema);
