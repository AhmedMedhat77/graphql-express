import { ObjectId } from "mongoose";

export class PostEntity {
  public title!: string;
  public content!: string;
  public userId!: ObjectId;
  public comments?: ObjectId[];
}
