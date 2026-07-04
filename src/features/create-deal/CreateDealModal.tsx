import { useState, type FormEvent } from "react";
import { useBoardStore } from "@/stores/board.store";
import { useUiStore } from "@/stores/ui.store";
import { PIPELINE_STAGES, type StageId } from "@/entities/pipeline";
import type { DealPriority } from "@/entities/deal";
import { Button, Input, Select } from "@/shared/ui";

export function CreateDealModal() {
  const isOpen = useUiStore((state) => state.isCreateDealOpen);
  const stage = useUiStore((state) => state.createDealStage);
  const closeCreateDeal = useUiStore((state) => state.closeCreateDeal);
  const addDeal = useBoardStore((state) => state.addDeal);

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [value, setValue] = useState("5000");
  const [priority, setPriority] = useState<DealPriority>("medium");
  const [selectedStage, setSelectedStage] = useState<StageId>((stage as StageId) ?? "new");

  if (!isOpen) return null;

  function resetAndClose() {
    setTitle("");
    setCompany("");
    setContactName("");
    setContactEmail("");
    setValue("5000");
    setPriority("medium");
    closeCreateDeal();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!title.trim() || !company.trim()) return;

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 7);

    addDeal({
      title: title.trim(),
      company: company.trim(),
      contactName: contactName.trim() || "Unassigned",
      contactEmail: contactEmail.trim() || "unknown@example.com",
      value: Number(value) || 0,
      priority,
      stage: selectedStage,
      dueDate: dueDate.toISOString(),
    });

    resetAndClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-[rgb(var(--color-surface))] p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">New Deal</h2>
          <button
            type="button"
            onClick={resetAndClose}
            className="text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <Input
            label="Deal title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Enterprise plan upgrade"
            autoFocus
          />
          <Input
            label="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Inc."
          />
          <div className="grid grid-cols-2 gap-3.5">
            <Input
              label="Contact name"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Jane Doe"
            />
            <Input
              label="Contact email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="jane@acme.com"
            />
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            <Input
              label="Deal value ($)"
              type="number"
              min={0}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <Select
              label="Priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as DealPriority)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Select>
          </div>
          <Select
            label="Stage"
            value={selectedStage}
            onChange={(e) => setSelectedStage(e.target.value as StageId)}
          >
            {PIPELINE_STAGES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </Select>

          <div className="mt-2 flex gap-3">
            <Button type="button" variant="secondary" fullWidth onClick={resetAndClose}>
              Cancel
            </Button>
            <Button type="submit" fullWidth>
              Create deal
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
