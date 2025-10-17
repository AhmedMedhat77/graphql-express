import { GraphQLID, GraphQLList, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import { IUser } from "../types/interfaces/user";
import { UserModel } from "../db/models/User/user.model";
import { PostModel } from "../db/models/post/post.model";
import { IPost } from "../types/interfaces/post";
import { IComment } from "../types/interfaces/comment";
import { CommentModel } from "../db/models/comment/comment.model";

const UserType = new GraphQLObjectType<IUser>({
  name: "User",
  fields: () => ({
    id: { type: GraphQLID },
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
    email: { type: GraphQLString },
    phone: { type: GraphQLString },
    fullName: { type: GraphQLString },
    createdAt: { type: GraphQLString },
  }),
});

// Forward declaration to avoid circular reference
let PostType: GraphQLObjectType<IPost>;

const CommentType = new GraphQLObjectType<IComment>({
  name: "Comment",
  fields: () => ({
    id: { type: GraphQLID },
    content: { type: GraphQLString },
    userId: { type: GraphQLID },
    postId: { type: GraphQLID },
    user: {
      type: UserType,
      resolve: async (parent) => {
        return await UserModel.findById(parent.userId);
      },
    },
    post: {
      type: PostType,
      resolve: async (parent) => {
        return await PostModel.findById(parent.postId);
      },
    },
  }),
});

PostType = new GraphQLObjectType<IPost>({
  name: "Post",
  fields: () => ({
    id: { type: GraphQLID },
    title: { type: GraphQLString },
    content: { type: GraphQLString },
    userId: { type: GraphQLID },
    user: {
      type: UserType,
      resolve: async (parent) => {
        return await UserModel.findById(parent.userId);
      },
    },
    comments: {
      type: new GraphQLList(CommentType),
      resolve: async (parent) => {
        return await CommentModel.find({ postId: parent._id });
      },
    },
  }),
});

const rootQuery = new GraphQLObjectType({
  name: "RootQuery",
  fields: {
    users: {
      type: new GraphQLList(UserType),
      resolve: async () => {
        return await UserModel.find({}).select("-password");
      },
    },
    user: {
      type: UserType,
      args: { id: { type: GraphQLID } },
      resolve: async (parent, args) => {
        return (await UserModel.findById(args.id).select("-password")) as IUser;
      },
    },
    posts: {
      type: new GraphQLList(PostType),
      resolve: async () => {
        return await PostModel.find({});
      },
    },
    post: {
      type: PostType,
      args: { id: { type: GraphQLID } },
      resolve: async (parent, args) => {
        return await PostModel.findById(args.id);
      },
    },
    comments: {
      type: new GraphQLList(CommentType),
      resolve: async () => {
        return await CommentModel.find({});
      },
    },
    comment: {
      type: CommentType,
      args: { id: { type: GraphQLID } },
      resolve: async (parent, args) => {
        return await CommentModel.findById(args.id);
      },
    },
  },
});

const rootSchema = new GraphQLSchema({ query: rootQuery });

export default rootSchema;
