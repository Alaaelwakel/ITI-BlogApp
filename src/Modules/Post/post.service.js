import PostModel from "../../DB/Post/Post.model.js";
import HttpError from "../../Utils/HttpError.js";

export const createPost = async (data) => {
  return await PostModel.create(data);
};

export const getAllPosts = async () => {
  return await PostModel.find()
    .populate("author", "name email")
    .populate("likes", "name email");
};

export const getPostById = async (id) => {
  const post = await PostModel.findById(id)
    .populate("author", "name email")
    .populate("likes", "name email");
  if (!post) {
    throw new HttpError("Post not found", 404);
  }
  return post;
};

export const updatePost = async (id, data) => {
  await getPostById(id);
  return await PostModel.findByIdAndUpdate(id, data, { new: true }).populate(
    "author",
    "name email",
  );
};

export const deletePost = async (id) => {
  await getPostById(id);
  return await PostModel.findByIdAndDelete(id);
};

export const likePost = async (postId, userId) => {
  const post = await PostModel.findById(postId);
  if (!post) {
    throw new HttpError("Post not found", 404);
  }

  if (post.likes.includes(userId)) {
    throw new HttpError("User already liked this post", 409);
  }

  post.likes.push(userId);
  await post.save();
  return post;
};

export const unlikePost = async (postId, userId) => {
  const post = await PostModel.findById(postId);
  if (!post) {
    throw new HttpError("Post not found", 404);
  }

  if (!post.likes.includes(userId)) {
    throw new HttpError("User has not liked this post", 409);
  }

  post.likes = post.likes.filter((id) => id.toString() !== userId);
  await post.save();
  return post;
};
