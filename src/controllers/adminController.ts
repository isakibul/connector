import { Request, Response } from "express";
import { RowDataPacket } from "mysql2";
import db from "../config/db";

interface CountRow extends RowDataPacket {
  total: number;
}

export const getAdminStats = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    const [
      [seniorsCount],
      [opportunitiesCount],
      [resourcesCount],
      [applicationsCount],
      [pendingApplicationsCount],
      [usersCount],
    ] = await Promise.all([
      db.query<CountRow[]>("SELECT COUNT(*) AS total FROM seniors"),
      db.query<CountRow[]>("SELECT COUNT(*) AS total FROM opportunities"),
      db.query<CountRow[]>("SELECT COUNT(*) AS total FROM resources"),
      db.query<CountRow[]>("SELECT COUNT(*) AS total FROM applications"),
      db.query<CountRow[]>(
        "SELECT COUNT(*) AS total FROM applications WHERE status = 'PENDING'"
      ),
      db.query<CountRow[]>("SELECT COUNT(*) AS total FROM users"),
    ]);

    return res.status(200).json({
      data: {
        totalSeniors: seniorsCount[0]?.total ?? 0,
        totalOpportunities: opportunitiesCount[0]?.total ?? 0,
        totalResources: resourcesCount[0]?.total ?? 0,
        totalApplications: applicationsCount[0]?.total ?? 0,
        pendingApplications: pendingApplicationsCount[0]?.total ?? 0,
        totalUsers: usersCount[0]?.total ?? 0,
      },
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
