import { useQuery } from "@tanstack/react-query";
import { contactApi } from "@/entities/contact";
import { Avatar, Skeleton } from "@/shared/ui";
import { formatCurrency, formatDate } from "@/shared/lib/format";

export function ContactsTable() {
  const { data, isLoading } = useQuery({
    queryKey: ["contacts"],
    queryFn: () => contactApi.getContacts(),
  });

  return (
    <div className="overflow-x-auto rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))]">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-[rgb(var(--color-border))] text-left text-xs text-[rgb(var(--color-text-muted))]">
            <th className="px-5 py-3 font-medium">Contact</th>
            <th className="px-5 py-3 font-medium">Company</th>
            <th className="px-5 py-3 font-medium">Open deals</th>
            <th className="px-5 py-3 font-medium">Last contacted</th>
            <th className="px-5 py-3 text-right font-medium">Total value</th>
          </tr>
        </thead>
        <tbody>
          {isLoading || !data
            ? Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="border-b border-[rgb(var(--color-border))] last:border-0">
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-8 w-40" />
                  </td>
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-4 w-24" />
                  </td>
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-4 w-10" />
                  </td>
                  <td className="px-5 py-3.5">
                    <Skeleton className="h-4 w-16" />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <Skeleton className="ml-auto h-4 w-16" />
                  </td>
                </tr>
              ))
            : data.map((contact) => (
                <tr key={contact.id} className="border-b border-[rgb(var(--color-border))] last:border-0">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar name={contact.name} />
                      <div>
                        <p className="font-medium leading-tight">{contact.name}</p>
                        <p className="text-xs text-[rgb(var(--color-text-muted))]">{contact.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[rgb(var(--color-text-muted))]">{contact.company}</td>
                  <td className="px-5 py-3.5">{contact.openDeals}</td>
                  <td className="px-5 py-3.5 text-[rgb(var(--color-text-muted))]">
                    {formatDate(contact.lastContactedAt)}
                  </td>
                  <td className="px-5 py-3.5 text-right font-medium">{formatCurrency(contact.totalValue)}</td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
