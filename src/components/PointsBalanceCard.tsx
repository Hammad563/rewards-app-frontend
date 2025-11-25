import React from "react";

type PointsBalanceCardProps = {
  pointsBalance: number;
  label?: string;
  iconText?: string;
  className?: string;
};

export default function PointsBalanceCard({
  pointsBalance,
  label = "Points balance",
  iconText = "P",
  className = "",
}: PointsBalanceCardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border p-4 flex items-center gap-4 ${className}`}
    >
      <div className="h-12 w-12 rounded-full bg-gray-900 text-white flex items-center justify-center text-xl font-bold">
        {iconText}
      </div>

      <div>
        <div className="text-sm text-gray-500">{label}</div>
        <div className="text-2xl font-semibold text-gray-900">
          {pointsBalance}
        </div>
      </div>
    </div>
  );
}
