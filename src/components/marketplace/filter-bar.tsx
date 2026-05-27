"use client";

import { categories } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function FilterBar() {
  return (
    <section className="space-y-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-4">
        <Input placeholder="Search by item or tag" />
        <Input placeholder="Location" />
        <select className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700">
          <option>Any condition</option>
          <option>Like New</option>
          <option>Good</option>
          <option>Fair</option>
        </select>
        <Button variant="primary">Apply Filters</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-brand-300 hover:bg-brand-50"
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}