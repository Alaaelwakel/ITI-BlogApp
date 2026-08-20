export const createPost = async (data, requester) => {
  return await PostModel.create({ ...data, author: requester.id });
};

export const updatePost = async (id, data, requester) => {
  const post = await getPostById(id);

  const isOwner = post.author._id.toString() === requester.id;
  if (!isOwner && requester.role !== "admin") {
    throw new HttpError("Not authorized to modify this post", 403);
  }

  return await PostModel.findByIdAndUpdate(id, data, { new: true }).populate(
    "author",
    "name email",
  );
};

export const deletePost = async (id, requester) => {
  const post = await getPostById(id);

  const isOwner = post.author._id.toString() === requester.id;
  if (!isOwner && requester.role !== "admin") {
    throw new HttpError("Not authorized to delete this post", 403);
  }

  return await PostModel.findByIdAndDelete(id);
};
