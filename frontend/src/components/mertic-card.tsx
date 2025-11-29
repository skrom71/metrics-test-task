import { formatMetric, formatNumber } from "@/lib/utils/format";
import { GeneralMetric } from "@/types";

export default function MetricCard({
  metric,
  onClick,
}: {
  metric: GeneralMetric;
  onClick: () => void;
}) {
  const { current, change, metricType } = metric;
  const previous = current - change;
  const percentageChange =
    previous === 0 ? (change > 0 ? 100 : 0) : (change / previous) * 100;
  const isPositive = change >= 0;

  return (
    <div
      className="px-4 py-3 w-full cursor-pointer hover:bg-gray-100"
      onClick={onClick}
    >
      <div className="flex flex-row items-center space-x-1">
        <p className="text-[16px] font-semibold">{formatNumber(current)}</p>

        <div className="flex items-baseline justify-center">
          <p
            className={`text-xs font-regular ${
              isPositive ? "text-positive" : "text-negative"
            }`}
          >
            {isPositive ? "+" : ""}
            {formatNumber(change)}
          </p>

          <p
            className={`text-xs font-regular ${
              isPositive ? "text-positive" : "text-negative"
            }`}
          >
            ({percentageChange.toFixed(1)}%)
          </p>
        </div>
      </div>

      <p className="text-subtitle text-xs font-regular">
        {formatMetric(metricType)}
      </p>
    </div>
  );
}
