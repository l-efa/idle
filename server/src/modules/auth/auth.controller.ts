import type { Request, Response } from "express";
import * as authService from "./auth.service.js";

export async function register(request: Request, response: Response) {
  const token = request.headers.authorization?.replace("Bearer ", "");
  const { username } = request.body;

  if (!token || !username) {
    return response.status(400).json({ error: "token or username missing!" });
  }

  console.log("token", token);
  console.log("username", username);

  try {
  } catch (error) {
    return response.status(401).json({ error: "Invalid or expired token" });
  }
}

export async function checkname(request: Request, response: Response) {
  const { username } = request.body;

  if (!username)
    return response.status(400).json({ message: "Missing field: username" });

  try {
    const doesUserExists = await authService.checkname(username);
    console.log("does user exist? ", doesUserExists);
    return response.status(200).send(doesUserExists);
  } catch (error) {
    return response.status(400).json({ message: "error occured" });
  }
}
