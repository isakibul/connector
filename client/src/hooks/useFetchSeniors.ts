"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import api from "../lib/api";

export interface Senior {
  id: number | string;
  fullName: string;
  avatar: string;
  address: string;
  position: string;
  industry: string;
  batch?: string | null;
  skills?: string | null;
  mobileNumber: string;
  email: string;
  linkedin: string;
}

const useFetchSeniors = () => {
  const [data, setData] = useState<Senior[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await api.get<Senior[]>("/api/seniors", {
          signal: controller.signal,
        });
        if (!controller.signal.aborted) {
          setData(Array.isArray(response.data) ? response.data : []);
          setError(null);
        }
      } catch (err) {
        if (!axios.isCancel(err) && !controller.signal.aborted) {
          const message =
            err instanceof Error ? err.message : "Unable to load seniors";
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
