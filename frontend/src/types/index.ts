export interface Metric {
  id: string;
  value: number;
  name: string;
  color: string;
  unit: string;
  is_active: boolean;
}

export enum MetricType {
  SUBSCRIBERS = "SUBSCRIBERS",
  POST_VIEWS = "POST_VIEWS",
  REACTIONS = "REACTIONS",
  NOTIFICATIONS = "NOTIFICATIONS",
  FORWARDING = "FORWARDING",
}

export interface GeneralMetric {
  metricType: MetricType;
  current: number;
  change: number;
}
