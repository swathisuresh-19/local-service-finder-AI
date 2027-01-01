
import { useState } from "react";
import { IndianRupee, TrendingUp, BriefcaseBusiness, Wallet } from "lucide-react";

interface Transaction {
  id: string;
  customer: string;
  service: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending";
}

function Earnings() {
  const [period, setPeriod] = useState("This Month");

  const transactions: Transaction[] = [
    { id: "TR101", customer: "Priya S", service: "Electrical Repair", date: "28 Dec 2026", amount: 500, status: "Paid" },
    { id: "TR102", customer: "Arun Kumar", service: "AC Repair", date: "26 Dec 2026", amount: 1200, status: "Paid" },
    { id: "TR103", customer: "Rahul M", service: "Plumbing", date: "24 Dec 2026", amount: 600, status: "Pending" },
    { id: "TR104", customer: "Divya R", service: "Fan Installation", date: "20 Dec 2026", amount: 350, status: "Paid" },
  ];

  const totals = {
    "This Week": { earnings: "₹3,200", jobs: "4", pending: "₹600" },
    "This Month": { earnings: "₹12,500", jobs: "18", pending: "₹600" },
    "This Year": { earnings: "₹85,000", jobs: "96", pending: "₹1,200" },
  };

  const current = totals[period as keyof typeof totals];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-dark">Earnings</h1>
          <p className="mt-2 text-gray-500">Track your service income and payments.</p>
        </div>

        <select
          value={period}
          onChange={e => setPeriod(e.target.value)}
          className="rounded-xl border bg-white px-4 py-3"
        >
          <option>This Week</option>
          <option>This Month</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {[
          { title: "Total Earnings", value: current.earnings, icon: IndianRupee },
          { title: "Completed Jobs", value: current.jobs, icon: BriefcaseBusiness },
          { title: "Pending Payments", value: current.pending, icon: Wallet },
        ].map(item => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <h2 className="mt-3 text-2xl font-bold text-dark">{item.value}</h2>
                </div>
                <div className="rounded-xl bg-green-50 p-3 text-primary">
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-green-50 p-3 text-primary">
            <TrendingUp size={24} />
          </div>
          <div>
            <h2 className="font-bold text-dark">Earnings Overview</h2>
            <p className="text-sm text-gray-500">Selected period: {period}</p>
          </div>
        </div>
        <p className="mt-5 text-3xl font-bold text-primary">{current.earnings}</p>
        <p className="mt-1 text-sm text-gray-500">
          Sample earnings information for demonstration.
        </p>
      </div>

      <section>
        <h2 className="mb-4 text-xl font-bold text-dark">Recent Transactions</h2>
        <div className="overflow-x-auto rounded-2xl border bg-white">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Service</th>
                <th className="p-4">Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(item => (
                <tr key={item.id} className="border-t">
                  <td className="p-4 font-medium">{item.id}</td>
                  <td className="p-4">{item.customer}</td>
                  <td className="p-4">{item.service}</td>
                  <td className="p-4">{item.date}</td>
                  <td className="p-4 font-semibold">₹{item.amount}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status === "Paid"
                        ? "bg-green-50 text-green-700"
                        : "bg-orange-50 text-orange-700"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Earnings;
