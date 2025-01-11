"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export interface Senior {
  id: number | string;
  fullName: string;
  avatar: string;
  address: string;
  position: string;
  industry: string;
  mobileNumber: string;
  email: string;
  linkedin: string;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

const useFetchSeniors = () => {
  const [data, setData] = useState<Senior[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get<Senior[]>(
          `${API_BASE_URL}/api/seniors`,
          { signal: controller.signal }
        );
        if (!controller.signal.aborted) {
          setData(response.data);
          setError(null);
        }
      } catch (err) {
        if (!axios.isCancel(err) && !controller.signal.aborted) {
          const message =
            err instanceof Error ? err.message : "An error occurred";
          console.error("Error fetching seniors:", message);
          setError(message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void fetchData();
    return () => controller.abort();
  }, []);

  return { data, loading, error };
};

export default useFetchSeniors;
