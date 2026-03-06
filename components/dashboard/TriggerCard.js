import { TrendingUp } from "lucide-react";
import Link from "next/link";

export default function TriggerCard({ title, event, impact }) {
  return (
    <div className="bg-white dark:bg-gray-800
border border-gray-200 dark:border-gray-700 shadow-md rounded-lg p-6  hover:shadow-lg transition">

      <div className="flex items-center gap-2 mb-2 text-blue-600">
        <TrendingUp size={18} />
        <h2 className="font-semibold">{title}</h2>
      </div>

      <p className="text-gray-800 dark:text-gray-200 mb-3">
        {event}
      </p>

      <div className="text-smtext-gray-500 dark:text-gray-400">
        Impact: {impact}
      </div>

      <Link href="/battlecard">
  <button className="mt-4 bg-black text-white px-4 py-2 rounded">
    Generate Battle Card
  </button>
</Link>
    </div>
  );
}