import { useState, type FormEvent } from "react";
import type { Deal, DealPriority } from "@/entities/deal";
import { PIPELINE_STAGES, type StageId } from "@/entities/pipeline";
import { Button, Input, Select, Textarea } from "@/shared/ui";
import { useBoardStore } from "@/stores/board.store";

export function DealEditor({ deal, onClose }: { deal: Deal; onClose: () => void }) {
  const updateDeal = useBoardStore((state) => state.updateDeal);
  const removeDeal = useBoardStore((state) => state.removeDeal);

  const [title, setTitle] = useState(deal.title);
  const [company, setCompany] = useState(deal.company);
  const [contactName, setContactName] = useState(deal.contactName);
  const [contactEmail, setContactEmail] = useState(deal.contactEmail);
  const [value, setValue] = useState(String(deal.value));
  const [priority, setPriority] = useState<DealPriority>(deal.priority);
  const [stage, setStage] = useState<StageId>(deal.stage);
  const [dueDate, setDueDate] = useState(deal.dueDate.slice(0, 10));
  const [notes, setNotes] = useState(deal.notes);
  const [tagsInput, setTagsInput] = useState(deal.tags.join(", "));

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    updateDeal(deal.id, {
      title: title.trim(),
      company: company.trim(),
      contactName: contactName.trim(),
      contactEmail: contactEmail.trim(),
      value: Number(value) || 0,
      priority,
      stage,
      dueDate: new Date(dueDate).toISOString(),
      notes,
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    });
    onClose();
  }

  function handleDelete() {
    removeDeal(deal.id);
    onClose();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input label="Deal title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Input label="Company" value={company} onChange={(e) => setCompany(e.target.value)} />

      <div className="grid grid-cols-2 gap-3.5">
        <Input label="Contact name" value={contactName} onChange={(e) => setContactName(e.target.value)} />
        <Input
          label="Contact email"
          type="email"
          value={contactEmail}
          onChange={(e) => setContactEmail(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <Input label="Deal value ($)" type="number" min={0} value={value} onChange={(e) => setValue(e.target.value)} />
        <Select label="Priority" value={priority} onChange={(e) => setPriority(e.target.value as DealPriority)}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-3.5">
        <Select label="Stage" value={stage} onChange={(e) => setStage(e.target.value as StageId)}>
          {PIPELINE_STAGES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </Select>
        <Input label="Due date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
      </div>

      <Input
        label="Tags (comma separated)"
        value={tagsInput}
        onChange={(e) => setTagsInput(e.target.value)}
        placeholder="enterprise, renewal"
      />

      <Textarea label="Notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} />

      <div className="mt-2 flex items-center justify-between gap-3">
        <button type="button" onClick={handleDelete} className="text-sm font-medium text-red-600 hover:text-red-700">
          Delete deal
        </button>
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save changes</Button>
        </div>
      </div>
    </form>
  );
}
