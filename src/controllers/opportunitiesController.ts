import { Request, Response } from "express";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../config/db";

export const getAllOpportunities = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { search, jobType } = req.query;
    const conditions: string[] = [];
    const params: string[] = [];

    if (typeof jobType === "string" && jobType.trim() && jobType !== "All") {
      conditions.push("jobType = ?");
      params.push(jobType.trim());
    }

    if (typeof search === "string" && search.trim()) {
      const like = `%${search.trim()}%`;
      conditions.push("(title LIKE ? OR companyName LIKE ? OR location LIKE ?)");
      params.push(like, like, like);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT * FROM opportunities ${where} ORDER BY createdAt DESC`,
      params
    );

    return res.status(200).json({ data: rows });
  } catch (error) {
    console.error("Error fetching opportunities:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const createOpportunity = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { title, companyName, location, jobType, experience, deadline, link } =
      req.body;
    if (!title || !companyName || !location || !deadline || !link) {
      return res.status(400).json({ message: "All required job fields must be filled." });
    }

    const [result] = await db.query<ResultSetHeader>(
      `INSERT INTO opportunities (title, companyName, location, jobType, experience, deadline, link)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        companyName,
        location,
        jobType || "Full-time",
        experience || "Fresher / Entry Level",
        deadline,
        link,
      ]
    );

    return res.status(201).json({
      message: "Opportunity posted successfully.",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error creating opportunity:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateOpportunity = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid opportunity ID." });
    }

    const { title, companyName, location, jobType, experience, deadline, link } =
      req.body;

    const [result] = await db.query<ResultSetHeader>(
      `UPDATE opportunities
       SET title = COALESCE(?, title),
           companyName = COALESCE(?, companyName),
           location = COALESCE(?, location),
           jobType = COALESCE(?, jobType),
           experience = COALESCE(?, experience),
           deadline = COALESCE(?, deadline),
           link = COALESCE(?, link)
       WHERE id = ?`,
      [
        title ?? null,
        companyName ?? null,
        location ?? null,
        jobType ?? null,
        experience ?? null,
        deadline ?? null,
        link ?? null,
        id,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Opportunity not found." });
    }

    return res.status(200).json({ message: "Opportunity updated." });
  } catch (error) {
    console.error("Error updating opportunity:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteOpportunity = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid opportunity ID." });
    }

    const [result] = await db.query<ResultSetHeader>(
      "DELETE FROM opportunities WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Opportunity not found." });
    }

    return res.status(200).json({ message: "Opportunity deleted." });
  } catch (error) {
    console.error("Error deleting opportunity:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
