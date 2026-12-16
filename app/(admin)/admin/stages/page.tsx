import { connection } from "next/server";
import { Suspense } from "react";

import { listStages } from "@/lib/data-access/admin";

import { createStage, deleteStage, moveStage, updateStage } from "../actions";
import { Card, Empty, Loading, buttonClass, ghostButtonClass, inputClass, labelClass } from "../_components/ui";

export default function StagesPage() {
  return (
    <>
      <h1 className="font-display text-[40px] leading-[48px] text-on-surface">Stages</h1>
      <p className="font-body text-[14px] text-on-surface-variant">
        The pipeline every project moves through. Clients see these names and descriptions, in this order, in their portal and tracking page.
      </p>
      <Suspense fallback={<Loading />}>
        <Stages />
      </Suspense>
    </>
  );
}

async function Stages() {
  await connection();
  const stages = await listStages();
  return (
    <>
      <Card title="Pipeline">
        {stages.length === 0 ? <Empty>No stages yet.</Empty> : (
          <ol className="flex flex-col gap-3">
            {stages.map((s, i) => (
              <li key={s.id} className="rounded-[14px] border border-outline-variant p-3">
                <form action={updateStage} className="grid gap-2 sm:grid-cols-[40px_1fr_2fr_auto] sm:items-end">
                  <input type="hidden" name="stageId" value={s.id} />
                  <span className="font-display text-[22px] text-on-surface-variant">{i + 1}</span>
                  <label className={labelClass}>Name<input name="name" defaultValue={s.name} required maxLength={80} className={inputClass} /></label>
                  <label className={labelClass}>Description<input name="description" defaultValue={s.description ?? ""} maxLength={1000} className={inputClass} /></label>
                  <button className={ghostButtonClass}>Save</button>
                </form>
                <div className="mt-2 flex flex-wrap items-center gap-2 font-body text-[13px] text-on-surface-variant">
                  <span>{s.projectCount} project{s.projectCount === 1 ? "" : "s"} here · {s.taskCount} task{s.taskCount === 1 ? "" : "s"}</span>
                  <form action={moveStage}><input type="hidden" name="stageId" value={s.id} /><input type="hidden" name="direction" value="up" /><button className={ghostButtonClass} disabled={i === 0}>↑</button></form>
                  <form action={moveStage}><input type="hidden" name="stageId" value={s.id} /><input type="hidden" name="direction" value="down" /><button className={ghostButtonClass} disabled={i === stages.length - 1}>↓</button></form>
                  {s.projectCount === 0 && s.taskCount === 0 && (
                    <form action={deleteStage}><input type="hidden" name="stageId" value={s.id} /><button className={ghostButtonClass}>Delete</button></form>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}
      </Card>
      <Card title="Add a stage">
        <form action={createStage} className="grid gap-3 sm:grid-cols-[1fr_2fr_auto] sm:items-end">
          <label className={labelClass}>Name<input name="name" required maxLength={80} className={inputClass} placeholder="Testing" /></label>
          <label className={labelClass}>Description<input name="description" maxLength={1000} className={inputClass} placeholder="What happens in this stage" /></label>
          <button className={buttonClass}>Add stage</button>
        </form>
      </Card>
    </>
  );
}
