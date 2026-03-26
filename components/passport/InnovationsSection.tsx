const INNOVATIONS = [
  {
    id: "innov-1",
    title: "Adaptive Feedback Loop Prototype",
    summary:
      "Designed a lightweight system that dynamically adjusts practice exercises based on a learner's recent skill scores, reducing repetitive content by ~40%.",
    tags: ["UX Design", "Learning Systems"],
    date: "Feb 2025",
  },
  {
    id: "innov-2",
    title: "Peer-Review Calibration Framework",
    summary:
      "Proposed a structured rubric for peer evaluations that increased consistency scores by 25% across a cohort of 30 learners in a pilot session.",
    tags: ["Assessment", "Collaboration"],
    date: "Jan 2025",
  },
  {
    id: "innov-3",
    title: "Micro-Reflection Templates",
    summary:
      "Created a set of five guided reflection prompts shown at session end; adoption led to a measurable improvement in self-assessment accuracy over two sprints.",
    tags: ["Metacognition", "Tooling"],
    date: "Dec 2024",
  },
];

export default function InnovationsSection() {
  return (
    <div className="px-6 py-5 space-y-4">
      <h2 className="text-xs font-semibold text-muted uppercase tracking-wide">
        Innovations
      </h2>

      <div className="space-y-3">
        {INNOVATIONS.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border border-border bg-background p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="text-sm font-semibold text-foreground">{item.title}</p>
              <span className="text-xs text-muted flex-shrink-0">{item.date}</span>
            </div>
            <p className="mt-1.5 text-xs text-muted leading-relaxed">{item.summary}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-lumi/10 text-lumi"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
