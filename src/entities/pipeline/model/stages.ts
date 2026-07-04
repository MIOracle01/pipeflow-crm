export type StageId = "new" | "contacted" | "qualified" | "proposal" | "won" | "lost";

export interface StageDefinition {
  id: StageId;
  title: string;
  colorClass: string;
}

export const PIPELINE_STAGES: StageDefinition[] = [
  { id: "new", title: "New", colorClass: "bg-zinc-400" },
  { id: "contacted", title: "Contacted", colorClass: "bg-blue-400" },
  { id: "qualified", title: "Qualified", colorClass: "bg-violet-400" },
  { id: "proposal", title: "Proposal Sent", colorClass: "bg-amber-400" },
  { id: "won", title: "Won", colorClass: "bg-emerald-500" },
  { id: "lost", title: "Lost", colorClass: "bg-red-400" },
];

export function stageById(id: StageId): StageDefinition {
  return PIPELINE_STAGES.find((stage) => stage.id === id) ?? PIPELINE_STAGES[0];
}
