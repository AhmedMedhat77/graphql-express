import { Request, Response } from "express";
import { ICreatePostDto } from "./post.dto";
import { PostFactory } from "./factory";
import { PostModel } from "../../db/models/post/post.model";
import { successResponse } from "../../utils/response";

class PostService {
  private postFactory = new PostFactory();
  createPost = async (req: Request, res: Response) => {
    const createPostDto: ICreatePostDto = req.body;
    const postEntity = await this.postFactory.createPost(createPostDto);
    const post = await PostModel.create(postEntity);
    return successResponse(res, {
      statusCode: 201,
      message: "Post created successfully",
      data: post,
    });
  };
}

export default new PostService();
