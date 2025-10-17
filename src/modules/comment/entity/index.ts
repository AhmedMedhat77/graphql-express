import { ObjectId } from "mongoose";

export class CommentEntity {
  public content!: string;
  public userId!: ObjectId;
  public postId!: ObjectId;
}
