import CommentModel from "../../DB/Comment/Comment.model.js";
import HttpError from "../../Utils/HttpError.js";

export const createComment = async (postId, data) => {
  return await CommentModel.create({ ...data, post: postId });
};

export const getAllPostComments = async (postId) => {
  return await CommentModel.find({ post: postId }).populate(
    "author",
    "name email",
  );
};

export const getCommentById = async (postId, commentId) => {
  const comment = await CommentModel.findOne({
    _id: commentId,
    post: postId,
  }).populate("author", "name email");
  if (!comment) {
    throw new HttpError("Comment not found", 404);
  }
  return comment;
};

export const updateComment = async (postId, commentId, data) => {
  await getCommentById(postId, commentId);
  return await CommentModel.findByIdAndUpdate(commentId, data, { new: true });
};

export const deleteComment = async (postId, commentId) => {
  await getCommentById(postId, commentId);
  return await CommentModel.findByIdAndDelete(commentId);
};
