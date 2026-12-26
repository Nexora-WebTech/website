import { connection } from "next/server";
import { Suspense } from "react";

import { chatwootConversationUrl } from "@/lib/chatwoot-url";
import { listEnquiries } from "@/lib/data-access/admin";

import { deleteEnquiry, setEnquiryStatus } from "../actions";
import { Card, Empty, Loading, Pill, formatDate, ghostButtonClass, inputClass } from "../_components/ui";

const STATUSES = ["new", "contacted", "qualified", "won", "lost"] as const;

export default function EnquiriesPage() {
  return (
    <>
      <h1 className="font-display text-[40px] leading-[48px] text-on-surface">Enquiries</h1>
      <Suspense fallback={<Loading />}>
        <Enquiries />
      </Suspense>
    </>
  );
}

async function Enquiries() {
  await connection();
  const rows = await listEnquiries();
  return (
    <Card>
      {rows.length === 0 ? (
        <Empty>No enquiries yet. Quote requests from the site and new Chatwoot conversations show up here.</Empty>
      ) : (
        <ul className="flex flex-col divide-y divide-outline-variant">
          {rows.map((e) => (
            <li key={e.id} className="flex min-w-0 flex-col gap-2 py-3 font-body text-[14px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 break-words [overflow-wrap:anywhere]">
                  <span className="font-medium">{e.name}</span>
                  {e.email && <span className="text-on-surface-variant"> · {e.email}</span>}
                  {e.phone && <span className="text-on-surface-variant"> · {e.phone}</span>}
                </span>
                <span className="flex items-center gap-2 text-on-surface-variant">
                  {e.source && <Pill>{e.source}</Pill>}
                  {formatDate(e.createdAt)}
                </span>
              </div>
              {(e.company || e.serviceInterest || e.budget || e.timeline) && (
                <p className="text-on-surface-variant">
                  {[
                    e.company && `Company: ${e.company}`,
                    e.serviceInterest && `Service: ${e.serviceInterest}`,
                    e.budget && `Budget: ${e.budget}`,
                    e.timeline && `Timing: ${e.timeline}`,
                  ].filter(Boolean).join(" · ")}
                </p>
              )}
              <p className="max-h-60 overflow-y-auto whitespace-pre-wrap break-words text-on-surface-variant [overflow-wrap:anywhere]">{e.message}</p>
              <form key={e.status} action={setEnquiryStatus} className="flex items-center gap-2">
                <input type="hidden" name="enquiryId" value={e.id} />
                <select name="status" defaultValue={e.status} aria-label="Status" className={`${inputClass} w-auto py-1`}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button className={ghostButtonClass}>Update</button>
                {e.source === "chatwoot" && e.externalRef && (
                  <a href={chatwootConversationUrl(e.externalRef)} target="_blank" rel="noreferrer" className={ghostButtonClass}>
                    Open in Chatwoot
                  </a>
                )}
              </form>
              <details className="text-on-surface-variant">
                <summary className="cursor-pointer select-none">Delete…</summary>
                <form action={deleteEnquiry} className="mt-2 flex items-center gap-2">
                  <input type="hidden" name="enquiryId" value={e.id} />
                  <span>Delete this enquiry and its notes? This can&apos;t be undone.</span>
                  <button className={ghostButtonClass} aria-label={`Yes, delete the enquiry from ${e.name}`}>Yes, delete</button>
                </form>
              </details>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
