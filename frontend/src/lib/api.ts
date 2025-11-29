import { GeneralMetric, MetricType } from "@/types";

const API_BASE_URL = process.env.SERVER_URL || "http://localhost:4000/api";

export const fetchGeneralMetrics = async (): Promise<GeneralMetric[]> => {
  const response = await fetch(`${API_BASE_URL}/metrics/general`);
  if (!response.ok) {
    throw new Error("Failed to fetch general metrics");
  }
  return response.json();
};

export const updateGeneralMetric = async (
  metric: GeneralMetric
): Promise<GeneralMetric[]> => {
  const response = await fetch(`${API_BASE_URL}/metrics/update-general`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(metric),
  });

  if (!response.ok) {
    let errorMessage = "Failed to update general metrics";

    try {
      const errorData = await response.json();
      if (Array.isArray(errorData.message)) {
        errorMessage = errorData.message.join(" ");
      } else if (typeof errorData.message === "string") {
        errorMessage = errorData.message;
      }
    } catch (err) {}

    throw new Error(errorMessage);
  }

  return response.json();
};
