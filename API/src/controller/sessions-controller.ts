import { Request, Response } from "express";
import { AppError } from "@/utils/AppError";
import { authConfig } from "@/configs/auth";
import { prisma } from "@/database/prisma";
import { z } from "zod";
import { compare } from "bcrypt";
import { sign } from "jsonwebtoken";

class SessionsController {
  async createU(request: Request, response: Response) {
    const bodySchema = z.object({
      email: z.string().email(),
      password: z.string().min(6),
    });

    const { email, password } = bodySchema.parse(request.body);

    const user = await prisma.user.findFirst({
      where: { email },
    });

    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const passwordMatched = await compare(password, user.password);

    if (!passwordMatched) {
      throw new AppError("Invalid email or password", 401);
    }

    const { secret, expiresIn } = authConfig.jwt;

    const token = sign({ role: user.role ?? "cliente" }, secret, {
      subject: String(user.id),
      expiresIn,
    });

    return response.json({ token });
  }

  async createT(request: Request, response: Response) {
    const bodySchema = z.object({
      email: z.string().email(),
      password: z.string().min(6),
    });

    const { email, password } = bodySchema.parse(request.body);

    const technical = await prisma.technical.findFirst({
      where: { email },
    });

    if (!technical) {
      throw new AppError("Invalid email or password", 401);
    }

    const passwordMatched = await compare(password, technical.password);

    if (!passwordMatched) {
      throw new AppError("Invalid email or password", 401);
    }

    const { secret, expiresIn } = authConfig.jwt;

    const token = sign({ role: technical.role ?? "technical" }, secret, {
      subject: String(technical.id),
      expiresIn,
    });

    return response.json({ token });
  }
}
export { SessionsController };
