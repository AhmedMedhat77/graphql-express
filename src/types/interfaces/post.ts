import type { Types } from "mongoose";
import type { IComment } from "./comment.js";

export interface IPost {
  _id: Types.ObjectId;
  title: string;
  content: string;
  userId: Types.ObjectId;
  comments: Types.ObjectId[];
}
