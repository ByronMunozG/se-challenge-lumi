const CERTIFICATIONS = [
  {
    id: "cert-1",
    title: "Critical Thinking Excellence",
    issuer: "Lumi Academy",
    date: "Mar 2025",
    description: "Awarded for outstanding performance in analytical reasoning across 3 consecutive sessions.",
  },
  {
    id: "cert-2",
    title: "Communication Mastery",
    issuer: "Lumi Academy",
    date: "Jan 2025",
    description: "Recognized for consistently clear and structured written and verbal communication.",
  },
];

const AWARDS = [
  {
    id: "award-1",
    title: "Top Performer — Q1 2025",
    description: "Ranked in the top 5% of learners based on overall skill scores this quarter.",
    date: "Mar 2025",
  },
  {
    id: "award-2",
    title: "Most Improved Learner",
    description: "Demonstrated the highest growth trajectory in problem-solving skills over the course.",
    date: "Feb 2025",
  },
];

export default function CertificationsSection() {
  return (
    <div className="px-6 py-5 space-y-4">
      <h2 className="text-xs font-semibold text-muted uppercase tracking-wide">
        Certifications &amp; Awards
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.id}
            className="rounded-lg border border-border bg-background p-4 flex gap-3"
          >
            <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-lumi/10 flex items-center justify-center text-lumi text-base">
              ✦
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground leading-tight">{cert.title}</p>
              <p className="text-xs text-muted mt-0.5">{cert.issuer} · {cert.date}</p>
              <p className="text-xs text-muted mt-1.5 leading-relaxed">{cert.description}</p>
            </div>
          </div>
        ))}

        {AWARDS.map((award) => (
          <div
            key={award.id}
            className="rounded-lg border border-border bg-background p-4 flex gap-3"
          >
            <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-500 text-base">
              ★
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground leading-tight">{award.title}</p>
              <p className="text-xs text-muted mt-0.5">{award.date}</p>
              <p className="text-xs text-muted mt-1.5 leading-relaxed">{award.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
