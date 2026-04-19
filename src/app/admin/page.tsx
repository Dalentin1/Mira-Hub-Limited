import { getAllProperties, formatNaira } from "@/lib/data/properties";
import { Building, Home, DollarSign, Activity } from "lucide-react";
import Link from "next/link";
import { db } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getSubmissionCounts() {
  try {
    const [contactResult, ticketingResult] = await Promise.all([
      db.query("SELECT COUNT(*) as count FROM contact_submission"),
      db.query("SELECT COUNT(*) as count FROM ticketing_submission"),
    ]);
    return (
      Number(contactResult.rows[0]?.count ?? 0) +
      Number(ticketingResult.rows[0]?.count ?? 0)
    );
  } catch (error) {
    console.error("Failed to fetch submission counts:", error);
    return 0;
  }
}

export default async function AdminDashboard() {
  const properties = await getAllProperties();
  const activeLeads = await getSubmissionCounts();

  const totalRealEstate = properties.filter(
    (p) => p.type === "real-estate",
  ).length;
  const totalAirbnb = properties.filter((p) => p.type === "airbnb").length;
  const totalValue = properties.reduce((acc, curr) => {
    const price =
      typeof curr.price === "string" ? parseFloat(curr.price) : curr.price || 0;
    return acc + price;
  }, 0);

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Welcome back, Boss!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Here is the overview of your properties and listings.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 flex items-center gap-4">
          <div className="bg-blue-50 dark:bg-gray-800 p-4 rounded-xl text-[var(--brand-blue)]">
            <Home className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">
              Real Estate
            </p>
            <p className="text-3xl font-black text-gray-900 dark:text-gray-100">
              {totalRealEstate}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 flex items-center gap-4">
          <div className="bg-orange-50 dark:bg-gray-800 p-4 rounded-xl text-orange-500">
            <Building className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">
              Airbnb
            </p>
            <p className="text-3xl font-black text-gray-900 dark:text-gray-100">
              {totalAirbnb}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 flex items-center gap-4">
          <div className="bg-green-50 dark:bg-gray-800 p-4 rounded-xl text-green-600">
            <DollarSign className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">
              Total Portfolio
            </p>
            <p className="text-xl font-black text-gray-900 dark:text-gray-100">
              {formatNaira(totalValue)}
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 flex items-center gap-4">
          <div className="bg-purple-50 dark:bg-gray-800 p-4 rounded-xl text-purple-600">
            <Activity className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">
              Active Leads
            </p>
            <p className="text-3xl font-black text-gray-900 dark:text-gray-100">
              {activeLeads}
            </p>
          </div>
        </div>
      </div>

      {/* Recent Properties Table */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm dark:shadow-none border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Recent Listings
          </h2>
          <div className="flex gap-2">
            <Link
              href="/admin/properties/list"
              className="text-[var(--brand-blue)] px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              View All →
            </Link>
            <Link
              href="/admin/add"
              className="bg-[var(--brand-blue)] text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              Add New
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wider">
                <th className="p-4 font-bold">Property ID</th>
                <th className="p-4 font-bold">Title</th>
                <th className="p-4 font-bold">Type</th>
                <th className="p-4 font-bold">Price</th>
                <th className="p-4 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 dark:text-gray-300">
              {properties
                .slice(-5)
                .reverse()
                .map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="p-4 font-mono text-sm">{p.id}</td>
                    <td className="p-4 font-medium">{p.title}</td>
                    <td className="p-4 uppercase text-xs font-bold text-gray-500 dark:text-gray-400">
                      {p.type}
                    </td>
                    <td className="p-4 font-medium">{formatNaira(p.price)}</td>
                    <td className="p-4">
                      <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
