import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../config/db";
import { AuthPayload, AuthRequest, signToken, UserRole } from "../middleware/auth";

interface UserRow extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}

export const register = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, email, password } = req.body as {
      name?: string;
      email?: string;
      password?: string;
    };

    if (!name || !email || !password || password.length < 6) {
      return res.status(400).json({
        message: "Name, email, and password (min 6 chars) are required.",
      });
    }

    const normalizedEmail = email.toLowerCase();
    const [existing] = await db.query<UserRow[]>(
      "SELECT id FROM users WHERE email = ?",
      [normalizedEmail]
    );
    if (existing.length > 0) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await db.query<ResultSetHeader>(
      "INSERT INTO users (name, email, passwordHash, role) VALUES (?, ?, ?, 'STUDENT')",
      [name, normalizedEmail, passwordHash]
    );

    const payload: AuthPayload = {
      id: result.insertId,
      name,
      email: normalizedEmail,
      role: "STUDENT",
    };

    return res.status(201).json({
      message: "Account created successfully.",
      data: { token: signToken(payload), user: payload },
    });
  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required." });
    }

    const normalizedEmail = email.toLowerCase();
    const [rows] = await db.query<UserRow[]>(
      "SELECT id, name, email, passwordHash, role FROM users WHERE email = ?",
      [normalizedEmail]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const payload: AuthPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    return res.status(200).json({
      message: "Logged in successfully.",
      data: { token: signToken(payload), user: payload },
    });
  } catch (error) {
    console.error("Error logging in:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getMe = async (
  req: AuthRequest,
  res: Response
): Promise<Response> => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  return res.status(200).json({ data: req.user });
};
