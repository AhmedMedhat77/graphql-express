import { model } from "mongoose";
import { postSchema } from "./post.schema";

export const PostModel = model("Post", postSchema);
