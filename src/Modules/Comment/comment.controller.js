import * as commentService from "./comment.service.js";

export const createComment = async (req, res, next) => {
  try {
    const comment = await commentService.createComment(req.params.id, req.body);
    res.status(201).json({ success: true, data: comment });
  } catch (error) {
    next(error);
  }
};

export const getAllPostComments = async (req, res, next) => {
  try {
    const comments = await commentService.getAllPostComments(req.params.id);
    res.status(200).json({ success: true, data: comments });
  } catch (error) {
    next(error);
  }
};

export const getCommentById = async (req, res, next) => {
  try {
    const comment = await commentService.getCommentById(
      req.params.id,
      req.params.cId,
    );
    res.status(200).json({ success: true, data: comment });
  } catch (error) {
    next(error);
  }
};

export const updateComment = async (req, res, next) => {
  try {
    const comment = await commentService.updateComment(
      req.params.id,
      req.params.cId,
      req.body,
    );
    res.status(200).json({ success: true, data: comment });
  } catch (error) {
    next(error);
  }
};

export const deleteComment = async (req, res, next) => {
  try {
    await commentService.deleteComment(req.params.id, req.params.cId);
    res.status(200).json({ success: true, message: "Comment deleted" });
  } catch (error) {
    next(error);
  }
};
