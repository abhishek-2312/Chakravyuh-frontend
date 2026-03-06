"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackButton() {

  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="flex items-center justify-center p-2 text-sm  hover:text-blue-600"
    >
      <ArrowLeft size={22} />
    </button>
  );
}