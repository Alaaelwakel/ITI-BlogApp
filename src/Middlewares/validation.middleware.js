import { validationResult } from 'express-validator';
import HttpError from '../Utils/HttpError.js';

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const messages = errors.array().map((err) => err.msg);
    return next(new HttpError(messages.join(', '), 400));
  }

  next();
};

export default validate;