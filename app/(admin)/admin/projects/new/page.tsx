import { createProject } from "../../actions";
import { BackLink, Card, buttonClass, inputClass, labelClass } from "../../_components/ui";

export default function NewProjectPage() {
  return (
    <>
      <BackLink href="/admin">Overview</BackLink>
      <h1 className="font-display text-[40px] leading-[48px] text-on-surface">New project</h1>
      <Card>
        <form action={createProject} className="grid gap-4 sm:grid-cols-2">
          <label className={`${labelClass} sm:col-span-2`}>Project name<input name="name" required maxLength={200} className={inputClass} placeholder="Bakery website redesign" /></label>
          <label className={labelClass}>Client name<input name="clientName" required maxLength={160} className={inputClass} /></label>
          <label className={labelClass}>Company<input name="clientCompany" maxLength={160} className={inputClass} /></label>
          <label className={labelClass}>Email<input name="clientEmail" type="email" maxLength={320} className={inputClass} /></label>
          <label className={labelClass}>Phone<input name="clientPhone" maxLength={40} className={inputClass} /></label>
          <label className={labelClass}>Quoted amount<input name="quotedAmount" inputMode="decimal" className={inputClass} placeholder="25000" /></label>
          <label className={labelClass}>Currency<input name="currency" defaultValue="INR" maxLength={3} className={inputClass} /></label>
          <label className={labelClass}>Start date<input name="startedAt" type="date" className={inputClass} /></label>
          <label className={labelClass}>Due date<input name="dueAt" type="date" className={inputClass} /></label>
          <div className="sm:col-span-2">
            <button className={buttonClass}>Create project</button>
          </div>
        </form>
      </Card>
    </>
  );
}
