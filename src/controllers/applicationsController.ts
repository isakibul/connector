import { Request, Response } from "express";
import { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../config/db";

const ALLOWED_STATUSES = ["PENDING", "APPROVED", "REJECTED"] as const;

export const submitApplication = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const {
      firstName,
      lastName,
      email,
      mobileNumber,
      city,
      involvement,
      specialties,
      referral,
    } = req.body;

    if (!firstName || !lastName || !email || !mobileNumber || !city || !involvement) {
      return res.status(400).json({
        message: "Please fill out all required community join fields.",
      });
    }

    const specialtiesStr = Array.isArray(specialties)
      ? specialties.join(", ")
      : String(specialties || "");

    const [result] = await db.query<ResultSetHeader>(
      `INSERT INTO applications (firstName, lastName, email, mobileNumber, city, involvement, specialties, referral)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        firstName,
        lastName,
        email,
        mobileNumber,
        city,
        involvement,
        specialtiesStr,
        referral || "",
      ]
    );

    return res.status(201).json({
      message: "Community application submitted successfully!",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error submitting application:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getAllApplications = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT * FROM applications ORDER BY createdAt DESC"
    );
    return res.status(200).json({ data: rows });
  } catch (error) {
    console.error("Error fetching applications:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateApplicationStatus = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body as { status?: string };

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid application ID." });
    }
    if (
      !status ||
      !ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])
    ) {
      return res.status(400).json({ message: "Invalid status value." });
    }

    const [result] = await db.query<ResultSetHeader>(
      "UPDATE applications SET status = ? WHERE id = ?",
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Application not found." });
    }

    return res.status(200).json({ message: "Application status updated." });
  } catch (error) {
    console.error("Error updating application:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteApplication = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid application ID." });
    }

    const [result] = await db.query<ResultSetHeader>(
      "DELETE FROM applications WHERE id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Application not found." });
    }

    return res.status(200).json({ message: "Application deleted." });
  } catch (error) {
    console.error("Error deleting application:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
