import { Request, Response } from "express";
import { CommentModel } from "../../db/models/comment/comment.model";
import { successResponse } from "../../utils/response";
import { ICreateCommentDto } from "./comment.dto";
import { CommentFactory } from "./factory";

class CommentService {
  private commentFactory = new CommentFactory();
  createComment = async (req: Request, res: Response) => {
    const createCommentDto: ICreateCommentDto = req.body;
    const commentEntity = await this.commentFactory.createComment(createCommentDto);

    const comment = await CommentModel.create(commentEntity);

    return successResponse(res, {
      statusCode: 201,
      message: "Comment created successfully",
      data: comment,
    });
  };
}

export default new CommentService();
