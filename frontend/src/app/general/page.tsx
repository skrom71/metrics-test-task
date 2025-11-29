"use client";

import MetricCard from "@/components/mertic-card";
import NotificationMetricCard from "@/components/notification-metric-card";
import { formatDate } from "@/lib/utils/format";
import { useEffect, useState } from "react";
import { fetchGeneralMetrics, updateGeneralMetric } from "@/lib/api";
import { GeneralMetric, MetricType } from "@/types";
import UpdateMetricPopup from "@/components/popup-update-general";

export default function GeneralPage() {
  const [metrics, setMetrics] = useState<GeneralMetric[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMetricType, setSelectedMetricType] =
    useState<MetricType | null>(null);

  const [selectedMetric, setSelectedMetric] = useState<GeneralMetric | null>(
    null
  );

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const title = "General";

  const order = [
    "SUBSCRIBERS",
    "NOTIFICATIONS",
    "POST_VIEWS",
    "FORWARDING",
    "REACTIONS",
  ];

  const sortedMetrics = [...metrics].sort(
    (a, b) => order.indexOf(a.metricType) - order.indexOf(b.metricType)
  );

  const today = new Date();
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 7);

  useEffect(() => {
    const getMetric = async () => {
      setLoading(true);
      try {
        const data = await fetchGeneralMetrics();
        setMetrics(data);
      } catch (error) {
        console.error("Failed to fetch", error);
      } finally {
        setLoading(false);
      }
    };

    getMetric();
  }, []);

  const handleUpdate = async (data: GeneralMetric) => {
    setIsPopupOpen(false);
    try {
      const updatedMetrics = await updateGeneralMetric({
        metricType: data.metricType,
        current: data.current,
        change: data.change,
      });
      setMetrics(updatedMetrics);
      await new Promise((resolve) => setTimeout(resolve, 300));
      alert("Metrics updated successfully");
    } catch (err) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      alert(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-200 flex items-center justify-center">
        <p className="text-gray-50">Loading data...</p>
      </div>
    );
  }

  if (metrics.length === 0) {
    return (
      <div className="min-h-screen bg-gray-200  flex items-center justify-center">
        <p className="text-gray-500">Data not available.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <div className="max-w-[420px] w-full bg-white p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <p className="text-[12px] text-subtitle pl-4">{title}</p>
          <p className="text-[12px] text-subtitle">
            {formatDate(sevenDaysAgo)} - {formatDate(today)}
          </p>
          {sortedMetrics.map((item, index) => {
            const subscriberItem = sortedMetrics.find(
              (m) => m.metricType === "SUBSCRIBERS"
            );

            const sub = subscriberItem ? subscriberItem.current : 0;

            if (item.metricType === "NOTIFICATIONS") {
              return (
                <NotificationMetricCard
                  key={index}
                  sub={sub}
                  metric={item}
                  onClick={() => {
                    setSelectedMetric(item);
                    setIsPopupOpen(true);
                  }}
                />
              );
            }

            return (
              <MetricCard
                key={index}
                metric={item}
                onClick={() => {
                  setSelectedMetric(item);
                  setIsPopupOpen(true);
                }}
              />
            );
          })}
        </div>
      </div>
      {isPopupOpen && selectedMetric && (
        <UpdateMetricPopup
          selectedMetric={selectedMetric}
          handleUpdate={handleUpdate}
          onClose={() => {
            setIsPopupOpen(false);
          }}
        />
      )}
    </div>
  );
}
