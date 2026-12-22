export type Status = "new" | "in_progress";
export type Filter = "all" | "new" | "in_progress";
export type ApiMode = "normal" | "empty" | "errorOnce";

export type RequestItem = {
  id: string;
  topic: string;
  status: Status;
};

export const STATUS_LABELS: Record<Status, string> = {
  new: "Новый",
  in_progress: "В работе",
};
