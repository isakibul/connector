import { Request, Response } from "express";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../config/db";

export const getAllResources = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { type, search } = req.query;
    const conditions: string[] = [];
    const params: string[] = [];

    if (typeof type === "string" && type.trim() && type !== "All") {
      conditions.push("certificateType = ?");
      params.push(type.trim());
    }

    if (typeof search === "string" && search.trim()) {
      const like = `%${search.trim()}%`;
      conditions.push("(title LIKE ? OR details LIKE ? OR connection LIKE ?)");
      params.push(like, like, like);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT * FROM resources ${where} ORDER BY id ASC`,
      params
    );

    return res.status(200).json({ data: rows });
  } catch (error) {
    console.error("Error fetching resources:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const createResource = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { title, icon, details, connection, certificateType, link } = req.body;
    if (!title || !details || !certificateType || !link) {
      return res.status(400).json({ message: "Required resource fields missing." });
    }

    const [result] = await db.query<ResultSetHeader>(
      `INSERT INTO resources (title, icon, details, connection, certificateType, link)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        title,
        icon || "/course-icons/IT_Support.png",
        details,
        connection || "learning new skills",
        certificateType,
        link,
      ]
    );

    return res.status(201).json({
      message: "Resource created successfully.",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error creating resource:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateResource = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid resource ID." });
    }

    const { title, icon, details, connection, certificateType, link } = req.body;
    const [result] = await db.query<ResultSetHeader>(
      `UPDATE resources
       SET title = COALESCE(?, title),
           icon = COALESCE(?, icon),
           details = COALESCE(?, details),
           connection = COALESCE(?, connection),
           certificateType = COALESCE(?, certificateType),
           link = COALESCE(?, link)
       WHERE id = ?`,
      [
        title ?? null,
        icon ?? null,
        details ?? null,
        connection ?? null,
        certificateType ?? null,
        link ?? null,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Resource not found." });
    }

    return res.status(200).json({ message: "Resource updated." });
  } catch (error) {
    console.error("Error updating resource:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteResource = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid resource ID." });
    }

    const [result] = await db.query<ResultSetHeader>(
      "DELETE FROM resources WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Resource not found." });
    }

    return res.status(200).json({ message: "Resource deleted." });
  } catch (error) {
    console.error("Error deleting resource:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
