import express from "express";
import cors from "cors";
import { connectDB } from "./db/connect";
import { globalErrorHandler } from "./utils/error/globalError";
// ROUTES
import AuthController from "./modules/auth/auth.controller";
import CommentController from "./modules/comment/comment.controller";
import PostController from "./modules/post/post.controller";
// CONFIG
import { config } from "./config/config";
// GRAPHQL
import { graphqlHTTP } from "express-graphql";
// SCHEMA
import rootSchema from "./schema/rootSchema";

const app = express();

app.use(cors());
app.use(express.json());

connectDB();
// Routes

app.use("/api/auth", AuthController);
app.use("/api/post", PostController);
app.use("/api/comment", CommentController);

app.use(
  "/graphql",
  graphqlHTTP({
    schema: rootSchema,
    graphiql: process.env.NODE_ENV !== "production",
  })
);

app.use(globalErrorHandler);

app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});
