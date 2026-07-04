import { ContactsTable } from "@/widgets/contacts-table/ContactsTable";

export function ContactsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Contacts</h1>
        <p className="text-sm text-[rgb(var(--color-text-muted))]">
          People associated with deals across your pipeline.
        </p>
      </div>
      <ContactsTable />
    </div>
  );
}
