import HttpError from "../Utils/HttpError.js";

const notFoundMW = (req, res, next) => {
  next(new HttpError(`Route not found: ${req.originalUrl}`, 404));
};

export default notFoundMW;
