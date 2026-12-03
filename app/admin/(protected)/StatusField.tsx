/** Draft / Published selector for admin forms (services, projects, case studies). */
export function StatusSelect({ defaultValue }: { defaultValue?: string | null }) {
  return (
    <div>
      <label htmlFor="status" className="block text-sm font-medium text-text mb-1.5">Status</label>
      <select
        id="status"
        name="status"
        defaultValue={defaultValue === "draft" ? "draft" : "published"}
        className="px-3 py-2.5 bg-surface border border-border rounded-lg text-text text-sm focus:outline-none focus:border-accent"
      >
        <option value="published">Published</option>
        <option value="draft">Draft (hidden from the website)</option>
      </select>
    </div>
  );
}

/** Small "Draft" pill for admin list tables. */
export function DraftBadge({ status }: { status?: string | null }) {
  if (status !== "draft") return null;
  return (
    <span className="ml-2 align-middle text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
      Draft
    </span>
  );
}
