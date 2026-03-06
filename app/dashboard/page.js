"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import TriggerCard from "../../components/dashboard/TriggerCard";
import { getTriggers } from "../../services/api";
import BackButton from "../../components/common/BackButton";

export default function Dashboard() {

  const [triggers, setTriggers] = useState([]);

  useEffect(() => {
    fetchTriggers();
  }, []);

  const fetchTriggers = async () => {
    try {
      const res = await getTriggers();
      setTriggers(res.data);
    } catch (error) {
      console.error("Error fetching triggers:", error);
    }
  };

  return (
    <DashboardLayout>
 <div className="flex items-center gap-2 mb-4 px-2">
  <BackButton />
  <h1 className="text-3xl font-bold bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Trigger Radar</h1>
</div>
      <div className="grid md:grid-cols-3 gap-6">

        {triggers.map((item, index) => (
          <TriggerCard
            key={index}
            title={item.title}
            event={item.event}
            impact={item.impact}
          />
        ))}

      </div>
      


    </DashboardLayout>
  );
}