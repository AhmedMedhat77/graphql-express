import { ICreateCommentDto } from "../comment.dto";
import { CommentEntity } from "../entity";

export class CommentFactory {
  createComment = async (createCommentDto: ICreateCommentDto) => {
    const commentEntity = new CommentEntity();
    commentEntity.content = createCommentDto.content;
    commentEntity.userId = createCommentDto.userId;
    commentEntity.postId = createCommentDto.postId;
    return commentEntity;
  };
}
