import Link from "next/link";
import { adminFetch } from "@/lib/admin-auth";
import type { CaseStudy } from "@/lib/api";
import { deleteCaseStudy } from "@/lib/actions/case-studies";
import { paginate } from "@/lib/pagination";
import Pagination from "@/components/admin/Pagination";
import { DraftBadge } from "../StatusField";

interface Props {
  searchParams: Promise<{ page?: string }>;
}

export default async function AdminCaseStudiesPage({ searchParams }: Props) {
  const { page } = await searchParams;
  const res = await adminFetch("/api/casestudies?includeDrafts=true");
  const allCaseStudies: CaseStudy[] = res.ok ? await res.json() : [];
  const { pageItems: caseStudies, currentPage, totalPages } = paginate(allCaseStudies, Number(page));

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display font-bold text-2xl text-text">Case Studies</h1>
        <Link
          href="/admin/case-studies/new"
          className="px-4 py-2 bg-accent hover:bg-[var(--color-accent-hover)] text-white text-sm font-semibold rounded-lg transition-colors"
        >
          New Case Study
        </Link>
      </div>

      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        {caseStudies.length === 0 ? (
          <p className="p-6 text-muted text-sm">No case studies yet.</p>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted uppercase text-xs tracking-wider">
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Industry</th>
                <th className="px-5 py-3">Featured</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {caseStudies.map((cs) => (
                <tr key={cs.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3 text-text font-medium">{cs.title}<DraftBadge status={cs.status} /></td>
                  <td className="px-5 py-3 text-muted">{cs.industry}</td>
                  <td className="px-5 py-3 text-muted">{cs.featured ? "Yes" : "No"}</td>
                  <td className="px-5 py-3 text-right whitespace-nowrap">
                    <Link
                      href={`/admin/case-studies/${cs.id}/edit`}
                      className="text-accent hover:underline mr-4"
                    >
                      Edit
                    </Link>
                    <form action={deleteCaseStudy.bind(null, cs.id)} className="inline">
                      <button type="submit" className="text-red-500 hover:underline">
                        Delete
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
        <Pagination currentPage={currentPage} totalPages={totalPages} />
      </div>
    </div>
  );
}
