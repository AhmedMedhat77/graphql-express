import type { Response } from "express";

export const successResponse = (
  res: Response,
  {
    statusCode = 200,
    message = "Success",
    data,
  }: {
    statusCode: number;
    message: string;
    data?: any;
  }
) => {
  return res.status(statusCode).json({ success: true, message, data });
};

export const errorResponse = (
  res: Response,
  {
    statusCode = 500,
    message = "Internal Server Error",
    data,
  }: {
    statusCode: number;
    message: string;
    data?: any;
  }
) => {
  return res.status(statusCode).json({ success: false, message, data });
};
