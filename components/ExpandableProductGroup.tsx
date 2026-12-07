"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { MidTermProduct } from "@/data/midTermProducts";
import MidTermProductCard from "./MidTermProductCard";
import { midTermColors } from "@/lib/midTermFonts";

const VISIBLE_COUNT = 3;

export default function ExpandableProductGroup({ products }: { products: MidTermProduct[] }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = products.length - VISIBLE_COUNT;
  const visible = expanded ? products : products.slice(0, VISIBLE_COUNT);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {visible.map((product) => (
          <MidTermProductCard key={product.slug} product={product} />
        ))}
      </div>
      {hiddenCount > 0 ? (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex w-fit items-center gap-1.5 text-sm font-semibold"
          style={{ fontFamily: "var(--font-fragment-mono), monospace", color: midTermColors.accent }}
        >
          {expanded ? "접기" : `전체 ${products.length}개 보기 (+${hiddenCount})`}
          <ChevronDown
            size={14}
            strokeWidth={2.5}
            className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      ) : null}
    </div>
  );
}
