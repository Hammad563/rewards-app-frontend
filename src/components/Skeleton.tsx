import React from "react";

type Box = {
  h: string; // height class like "h-8"
  w?: string; // width class like "w-48"
  rounded?: string; // "rounded", "rounded-lg", etc
};

type Props = {
  title?: string;
  boxes?: Box[];
  className?: string;
};

export default function Skeleton({
  boxes = [],
  className = "",
}: Props) {
  return (
    <div className={`p-8 ${className}`}>
      <div className="animate-pulse space-y-4">
        {boxes.map((b, i) => (
          <div
            key={i}
            className={[
              b.h,
              b.w || "w-full",
              "bg-gray-200",
              b.rounded || "rounded",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}
