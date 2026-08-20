import * as authService from "./auth.service.js";

export const signup = async (req, res, next) => {
  try {
    const { user, token } = await authService.signup(req.body);
    user.password = undefined;
    res.status(201).json({ success: true, data: { user, token } });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.login(email, password);
    user.password = undefined;
    res.status(200).json({ success: true, data: { user, token } });
  } catch (error) {
    next(error);
  }
};
