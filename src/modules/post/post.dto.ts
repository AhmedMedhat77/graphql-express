import { ObjectId } from "mongoose";

export interface ICreatePostDto {
  title: string;
  content: string;
  userId: ObjectId;
  comments: ObjectId[];
}
