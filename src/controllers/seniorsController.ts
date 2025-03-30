import { Request, Response } from "express";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../config/db";

export const getAllSeniors = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { search, industry } = req.query;
    const conditions: string[] = [];
    const params: string[] = [];

    if (typeof industry === "string" && industry.trim() && industry !== "All") {
      conditions.push("industry = ?");
      params.push(industry.trim());
    }

    if (typeof search === "string" && search.trim()) {
      const like = `%${search.trim()}%`;
      conditions.push(
        "(fullName LIKE ? OR position LIKE ? OR industry LIKE ? OR skills LIKE ? OR address LIKE ?)"
      );
      params.push(like, like, like, like, like);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT * FROM seniors ${whereClause} ORDER BY createdAt DESC`,
      params
    );

    return res.status(200).json(rows);
  } catch (error) {
    console.error("Error fetching seniors:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const createSenior = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const {
      fullName,
      avatar,
      address,
      position,
      industry,
      batch,
      skills,
      mobileNumber,
      email,
      linkedin,
    } = req.body;

    if (!fullName || !position || !industry || !email) {
      return res.status(400).json({
        message: "Full name, position, industry, and email are required.",
      });
    }

    const safeAvatar =
      avatar ||
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80";

    const [result] = await db.query<ResultSetHeader>(
      `INSERT INTO seniors (fullName, avatar, address, position, industry, batch, skills, mobileNumber, email, linkedin)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        fullName,
        safeAvatar,
        address || "Bogura, Bangladesh",
        position,
        industry,
        batch || null,
        skills || null,
        mobileNumber || "8801700000000",
        email,
        linkedin || "https://linkedin.com",
      ]
    );

    return res.status(201).json({
      message: "Senior profile added successfully.",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error creating senior:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateSenior = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid senior ID." });
    }

    const {
      fullName,
      avatar,
      address,
      position,
      industry,
      batch,
      skills,
      mobileNumber,
      email,
      linkedin,
    } = req.body;

    const [result] = await db.query<ResultSetHeader>(
      `UPDATE seniors
       SET fullName = COALESCE(?, fullName),
           avatar = COALESCE(?, avatar),
           address = COALESCE(?, address),
           position = COALESCE(?, position),
           industry = COALESCE(?, industry),
           batch = COALESCE(?, batch),
           skills = COALESCE(?, skills),
           mobileNumber = COALESCE(?, mobileNumber),
           email = COALESCE(?, email),
           linkedin = COALESCE(?, linkedin)
       WHERE id = ?`,
      [
        fullName ?? null,
        avatar ?? null,
        address ?? null,
        position ?? null,
        industry ?? null,
        batch ?? null,
        skills ?? null,
        mobileNumber ?? null,
        email ?? null,
        linkedin ?? null,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Senior not found." });
    }

    return res.status(200).json({ message: "Senior profile updated." });
  } catch (error) {
    console.error("Error updating senior:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteSenior = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid senior ID." });
    }

    const [result] = await db.query<ResultSetHeader>(
      "DELETE FROM seniors WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Senior not found." });
    }

    return res.status(200).json({ message: "Senior profile deleted." });
  } catch (error) {
    console.error("Error deleting senior:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
