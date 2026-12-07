import Link from "next/link";

import { AdminFlash } from "@/components/admin/admin-flash";
import { requirePermission } from "@/lib/admin/auth";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Dashboard",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const admin = await requirePermission("dashboard.view");
  const params = await searchParams;

  const [
    products,
    categories,
    collections,
    banners,
    articles,
    users,
    recentActivity,
  ] = await Promise.all([
    prisma.product.count({ where: { isActive: true } }),
    prisma.category.count({ where: { isActive: true } }),
    prisma.collection.count({ where: { isActive: true } }),
    prisma.banner.count({ where: { isActive: true } }),
    prisma.blogPost.count({ where: { isPublished: true } }),
    prisma.adminUser.count({ where: { isActive: true } }),
    prisma.activityLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      include: { adminUser: { select: { name: true } } },
    }),
  ]);

  const stats = [
    { label: "Active products", value: products, href: "/admin/products" },
    { label: "Categories", value: categories, href: "/admin/categories" },
    { label: "Collections", value: collections, href: "/admin/collections" },
    { label: "Active banners", value: banners, href: "/admin/banners" },
    { label: "Published articles", value: articles, href: "/admin/blogs" },
    { label: "Admin users", value: users, href: "/admin/users" },
  ];

  return (
    <div className="space-y-10">
      <div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-gold-dark">
          Admin dashboard
        </p>
        <h1 className="mt-3 font-heading text-4xl text-maroon sm:text-5xl">
          Welcome back, {admin.name.split(" ")[0]}.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/65">
          Manage the VIRSA COUTURE catalogue, editorial content and business
          settings from one place. Every change is written to the activity log.
        </p>
      </div>

      <AdminFlash params={params} />

      <section aria-labelledby="overview-heading">
        <h2 id="overview-heading" className="font-heading text-2xl text-maroon">
          Overview
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="border border-stone bg-ivory p-5 transition-shadow hover:shadow-[0_16px_40px_-28px_rgba(36,32,32,0.5)]"
            >
              <p className="text-[10px] uppercase tracking-[0.16em] text-charcoal/50">
                {stat.label}
              </p>
              <p className="mt-3 font-heading text-4xl text-maroon">
                {stat.value}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="activity-heading">
        <div className="flex items-end justify-between gap-4">
          <h2 id="activity-heading" className="font-heading text-2xl text-maroon">
            Recent activity
          </h2>
          <Link
            href="/admin/activity-logs"
            className="text-[11px] uppercase tracking-[0.14em] text-maroon hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="mt-5 overflow-x-auto border border-stone bg-ivory">
          {recentActivity.length === 0 ? (
            <p className="px-5 py-10 text-center text-sm text-charcoal/55">
              No activity recorded yet.
            </p>
          ) : (
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-stone bg-sand/60">
                <tr>
                  <th className="px-4 py-3 text-[10px] uppercase tracking-[0.14em] text-charcoal/55">
                    Time
                  </th>
                  <th className="px-4 py-3 text-[10px] uppercase tracking-[0.14em] text-charcoal/55">
                    Action
                  </th>
                  <th className="px-4 py-3 text-[10px] uppercase tracking-[0.14em] text-charcoal/55">
                    Entity
                  </th>
                  <th className="px-4 py-3 text-[10px] uppercase tracking-[0.14em] text-charcoal/55">
                    User
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((log) => (
                  <tr key={log.id} className="border-b border-stone/70 last:border-0">
                    <td className="px-4 py-3 text-charcoal/65">
                      {log.createdAt.toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </td>
                    <td className="px-4 py-3 font-medium text-maroon">
                      {log.action}
                    </td>
                    <td className="px-4 py-3 text-charcoal/70">
                      {log.entity ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-charcoal/70">
                      {log.adminUser?.name ?? "System"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
