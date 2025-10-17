import { ObjectId } from "mongoose";

export interface ICreateCommentDto {
  content: string;
  userId:ObjectId;
  postId: ObjectId;
}
