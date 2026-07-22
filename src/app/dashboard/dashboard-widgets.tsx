"use client";

import dynamic from "next/dynamic";

type DashboardOrder = {
  id: number;
  header: string;
  type: string;
  status: string;
  target: string;
  limit: string;
  reviewer: string;
};

const SectionCards = dynamic(() =>
  import("@/components/section-cards").then((mod) => mod.SectionCards)
);

const ChartAreaInteractive = dynamic(() =>
  import("@/components/chart-area-interactive").then(
    (mod) => mod.ChartAreaInteractive
  )
);

const DataTable = dynamic(() =>
  import("@/components/data-table").then((mod) => mod.DataTable)
);

export function DashboardWidgets({ data }: { data: DashboardOrder[] }) {
  return (
    <>
      <SectionCards />
      <div className="px-4 lg:px-6">
        <ChartAreaInteractive />
      </div>
      <DataTable data={data} />
    </>
  );
}
