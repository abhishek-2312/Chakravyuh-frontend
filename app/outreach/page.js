"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import PitchBox from "../../components/outreach/PitchBox";
import BackButton from "../../components/common/BackButton";
import axios from "axios";
import { getOutreach } from "../../services/api";

export default function OutreachPage() {

  const [pitch, setPitch] = useState("");

  useEffect(() => {
    fetchPitch();
  }, []);

  const fetchPitch = async () => {
    try {

      const res = await getOutreach();

      setPitch(res.data.pitch);

    } catch (error) {
      console.error("Error fetching pitch:", error);
    }
  };

  return (
    <DashboardLayout>

      <div className="flex items-center gap-2 mb-4 px-2">
        <BackButton />
        <h1 className="text-3xl font-bold bg-linear-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">OutReach Generator</h1>
      </div>

      {pitch ? (
        <PitchBox pitch={pitch} />
      ) : (
        <p>Generating AI pitch...</p>
      )}

    </DashboardLayout>
  );
}