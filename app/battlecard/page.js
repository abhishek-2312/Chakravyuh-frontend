"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import BattleCard from "../../components/Battlecard/battlecard";
import axios from "axios";
import BackButton from "../../components/common/BackButton";
import { getBattlecards } from "../../services/api";
export default function BattleCardPage() {

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchBattleCard();
  }, []);

  const fetchBattleCard = async () => {
    try {

      const res = await getBattlecards();

      setData(res.data);

    } catch (error) {
      console.error("Error fetching battle card:", error);
    }
  };

  return (
    <DashboardLayout>

      <div className="flex items-center gap-2 mb-4 px-2">
        <BackButton />
        <h1 className="text-3xl font-bold bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Competitor Battle Card</h1>
      </div>

      {data ? (
        <BattleCard
          competitor={data.competitor}
          weaknesses={data.weaknesses}
          advantages={data.advantages}
          strategy={data.strategy}
        />
      ) : (
        <p>Loading battle card...</p>
      )}

    </DashboardLayout>
  );
}