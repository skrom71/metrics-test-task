import { formatMetric } from "@/lib/utils/format";
import { GeneralMetric, MetricType } from "@/types";

export default function NotificationMetricCard({
  sub,
  metric,
  onClick,
}: {
  sub: number;
  metric: GeneralMetric;
  onClick: () => void;
}) {
  const { current, metricType } = metric;

  const result = sub === 0 ? 0 : parseFloat(((current / sub) * 100).toFixed(1));

  return (
    <div
      onClick={onClick}
      className="px-4 py-3 w-full cursor-pointer hover:bg-gray-100"
    >
      <div className="flex flex-row items-center space-x-1">
        <p className="text-[16px] font-semibold">{result}%</p>
      </div>

      <p className="text-subtitle text-xs font-regular">
        {formatMetric(metric.metricType)}
      </p>
    </div>
  );
}
