import { PostEntity } from "../entity";
import { ICreatePostDto } from "../post.dto";

export class PostFactory {
  createPost = async (createPostDto: ICreatePostDto) => {
    const postEntity = new PostEntity();
    postEntity.title = createPostDto.title;
    postEntity.content = createPostDto.content;
    postEntity.userId = createPostDto.userId;
    postEntity.comments = [];
    return postEntity;
  };
}
