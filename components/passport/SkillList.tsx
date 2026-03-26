"use client";

import { useState } from "react";
import type { CategoryPassport } from "@/lib/types";
import CategoryItem from "./CategoryCard";

interface SkillListProps {
  categories: CategoryPassport[];
  selectedSkillId: string | null;
  onSelectSkill: (id: string) => void;
}

export default function SkillList({
  categories,
  selectedSkillId,
  onSelectSkill,
}: SkillListProps) {
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(
    Object.fromEntries(categories.map((c) => [c.category.id, false])),
  );

  function toggle(id: string) {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="px-6 py-5 space-y-3">
      <h2 className="text-xs font-semibold text-muted uppercase tracking-wide">
        Category Scores
      </h2>
      {categories.map(({ category, skills }) => {
        const isOpen = openCategories[category.id];
        return (
          <CategoryItem
            key={category.id}
            isOpen={isOpen}
            toggle={toggle}
            category={category}
            skills={skills}
            selectedSkillId={selectedSkillId}
            onSelectSkill={onSelectSkill}
          />
        );
      })}
    </div>
  );
}
