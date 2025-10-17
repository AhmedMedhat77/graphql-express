import type { Request, Response } from "express";
import { UserModel } from "../../db/models/User/user.model";
import type { ILoginDto, IRegisterDto } from "./auth.dto";
import { AuthFactory } from "./factory/index";
import { generateToken } from "../../utils/token";
import { errorResponse, successResponse } from "../../utils/response";
import { comparePassword } from "../../utils/hashPassword";

export const AuthService = {
  authFactory: AuthFactory,
  register: async (req: Request, res: Response) => {
    const registerDTO: IRegisterDto = req.body;
    const authEntity = await AuthFactory.register(registerDTO);

    const user = await UserModel.create(authEntity);

    const accessToken = generateToken({ userId: user._id }, "15");
    const refreshToken = generateToken({ userId: user._id }, "7d");

    return successResponse(res, {
      statusCode: 201,
      message: "User registered successfully",
      data: { user, accessToken, refreshToken },
    });
  },
  login: async (req: Request, res: Response) => {
    const loginDTO: ILoginDto = req.body;
    const data = await AuthFactory.login(loginDTO);
    // 1.1 check if user exists
    const user = await UserModel.findOne({ $or: [{ email: data.email }, { phone: data.phone }] });

    if (!user) {
      return errorResponse(res, { statusCode: 401, message: "User not found" });
    }
    // 1.2 check if password is valid
    const isPasswordValid = await comparePassword(loginDTO.password, user.password);
    if (!isPasswordValid) {
      return errorResponse(res, { statusCode: 401, message: "Invalid password" });
    }
    // 1.3 generate token
    const accessToken = generateToken({ userId: user._id }, "15");
    const refreshToken = generateToken({ userId: user._id }, "7d");
    const userData = { ...user.toObject(), password: undefined };
    return successResponse(res, {
      statusCode: 200,
      message: "Login successful",
      data: { user: userData, accessToken, refreshToken },
    });
  },
};
