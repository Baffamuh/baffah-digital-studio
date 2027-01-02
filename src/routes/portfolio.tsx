import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { FolderOpen, Search } from "lucide-react";
import { z } from "zod";

import { EmptyState } from "@/components/site/empty-state";
import { PageHeader } from "@/components/site/page-header";
import { WorkCards } from "@/components/site/work-cards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { getPortfolioProjects } from "@/lib/content.functions";
import { pageHead } from "@/lib/site";

const portfolioQuery = (q: string, sale: boolean, page: number) =>
  queryOptions({
    queryKey: ["portfolio", q, sale, page],
    queryFn: () => getPortfolioProjects({ data: { q, sale, page } }),
  });

export const Route = createFileRoute("/portfolio")({
  validateSearch: z.object({
    q: z.string().optional().catch(undefined),
    sale: z.boolean().optional().catch(undefined),
    page: z.number().optional().catch(undefined),
  }),
  loaderDeps: ({ search }) => ({
    q: (search.q ?? "").slice(0, 100),
    sale: search.sale === true,
    page: Math.min(10000, Math.max(1, Math.floor(search.page || 1))),
  }),
  head: () => pageHead("Portfolio", "Projects completed by Baffah Labs and Solutions."),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(portfolioQuery(deps.q, deps.sale, deps.page));
  },
  pendingComponent: () => (
    <p role="status" className="mx-auto max-w-6xl px-5 py-20">
      Loading projects…
    </p>
  ),
  errorComponent: PortfolioError,
  notFoundComponent: () => <p className="p-8">Portfolio page not found.</p>,
  component: PortfolioPage,
});

function PortfolioError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <p>Projects could not be loaded.</p>
      <Button
        className="mt-4"
        onClick={async () => {
          await router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </div>
  );
}

function PortfolioPage() {
  const { q, sale, page } = Route.useLoaderDeps();
  const navigate = Route.useNavigate();
  const {
    data: { items, total },
    isFetching,
  } = useSuspenseQuery(portfolioQuery(q, sale, page));

  return (
    <main>
      <PageHeader eyebrow="Our work" title="Our projects" />
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <form
          key={q}
          role="search"
          className="mb-8 grid gap-4 rounded-2xl border bg-surface p-5 sm:grid-cols-[minmax(0,1fr)_auto]"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const term = String(data.get("q") ?? "")
              .trim()
              .slice(0, 100);
            void navigate({
              search: { ...(term ? { q: term } : {}), ...(sale ? { sale: true } : {}) },
            });
          }}
        >
          <div className="flex min-w-0 gap-2">
            <Input
              name="q"
              aria-label="Search projects"
              defaultValue={q}
              maxLength={100}
              placeholder="Search by project name or description"
              className="h-11 bg-background"
            />
            <Button type="submit" className="h-11">
              <Search aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Search</span>
            </Button>
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold">
            <Checkbox
              checked={sale}
              onCheckedChange={(checked) => {
                void navigate({
                  search: { ...(q ? { q } : {}), ...(checked === true ? { sale: true } : {}) },
                });
              }}
            />
            For sale only
          </label>
        </form>
        <div className="mb-6 flex items-center justify-between gap-4">
          <p role="status" className="text-sm text-muted-foreground">
            {isFetching
              ? "Updating projects…"
              : `${total} ${total === 1 ? "project" : "projects"} found`}
          </p>
          {q || sale || page > 1 ? (
            <Button asChild variant="ghost">
              <Link to="/portfolio" search={{}}>
                Clear filters
              </Link>
            </Button>
          ) : null}
        </div>
        {items.length ? (
          <WorkCards items={items} withEnquiry />
        ) : (
          <EmptyState
            icon={FolderOpen}
            title={q || sale || page > 1 ? "No matching projects" : "Project showcase coming soon"}
            text={
              q || sale || page > 1
                ? "Try another search or clear the filters to see all projects."
                : "Completed work will be featured here once it is ready to share."
            }
            action={
              <Button asChild variant="outline" size="xl">
                <Link to="/contact">Discuss your project</Link>
              </Button>
            }
          />
        )}
        {total > 12 ? (
          <nav
            aria-label="Portfolio pages"
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Button
              variant="outline"
              disabled={page <= 1}
              onClick={() =>
                void navigate({
                  search: { ...(q ? { q } : {}), ...(sale ? { sale: true } : {}), page: page - 1 },
                })
              }
            >
              Previous
            </Button>
            <p className="text-sm">
              Page {page} of {Math.ceil(total / 12)}
            </p>
            <Button
              variant="outline"
              disabled={page * 12 >= total}
              onClick={() =>
                void navigate({
                  search: { ...(q ? { q } : {}), ...(sale ? { sale: true } : {}), page: page + 1 },
                })
              }
            >
              Next
            </Button>
          </nav>
        ) : null}
      </div>
    </main>
  );
}
