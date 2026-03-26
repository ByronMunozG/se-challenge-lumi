"use client";

import { useMemo, useState } from "react";
import type {
  CategoryPassport,
  PersonPassport,
  SkillPassportEntry,
} from "@/lib/types";
import Navbar from "@/components/Navbar";
import SkillList from "./SkillList";
import SkillDetail from "./SkillDetail";
import SessionTimeline from "./SessionTimeline";
import CertificationsSection from "./CertificationsSection";
import InnovationsSection from "./InnovationsSection";

interface PassportShellProps {
  passport: PersonPassport;
}

type Tab = "overview" | "sessions";

function filterForCourse(
  categories: CategoryPassport[],
  courseId: string,
): CategoryPassport[] {
  return categories
    .map(({ category, skills }) => {
      const filteredSkills = skills
        .map((entry) => {
          const sessionScores = entry.scoreBySession.filter(
            (s) => s.courseId === courseId,
          );
          const avg =
            sessionScores.length > 0
              ? sessionScores.reduce((sum, s) => sum + s.score, 0) /
                sessionScores.length
              : null;
          return {
            ...entry,
            scoreBySession: sessionScores,
            skill:
              avg !== null
                ? { ...entry.skill, overallScore: Math.round(avg * 10) / 10 }
                : entry.skill,
          };
        })
        .filter((e) => e.scoreBySession.length > 0);

      const catAvg =
        filteredSkills.length > 0
          ? filteredSkills.reduce((sum, e) => sum + e.skill.overallScore, 0) /
            filteredSkills.length
          : category.overallScore;

      return {
        category: { ...category, overallScore: Math.round(catAvg * 10) / 10 },
        skills: filteredSkills,
      };
    })
    .filter((c) => c.skills.length > 0);
}

export default function PassportShell({ passport }: PassportShellProps) {
  const { person, courses, categories } = passport;

  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [activeCourseId, setActiveCourseId] = useState(courses[0]?.id ?? "");

  const filteredCategories = useMemo(
    () => filterForCourse(categories, activeCourseId),
    [categories, activeCourseId],
  );

  const sessionFeedbackMap = useMemo(() => {
    const map = new Map<
      string,
      { wentWell: string[]; areasOfImprovement: string[] }
    >();
    for (const course of courses) {
      for (const session of course.sessions) {
        for (const feedback of session.skillFeedback) {
          map.set(`${session.id}:${feedback.skillId}`, {
            wentWell: feedback.wentWell,
            areasOfImprovement: feedback.areasOfImprovement,
          });
        }
      }
    }
    return map;
  }, [courses]);

  const selectedEntry: SkillPassportEntry | null = selectedSkillId
    ? (filteredCategories
        .flatMap((c) => c.skills)
        .find((e) => e.skill.id === selectedSkillId) ?? null)
    : null;

  function handleSelectSkill(id: string) {
    setSelectedSkillId((prev) => (prev === id ? null : id));
  }

  function handleCourseChange(courseId: string) {
    setActiveCourseId(courseId);
    setSelectedSkillId(null);
    setActiveTab("overview");
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Skills Overview" },
    { id: "sessions", label: "Session Progress" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar personName={person.name} personRole={person.role} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 space-y-4">
        {/* Welcome banner */}
        <div className="rounded-xl border border-border bg-surface px-5 py-4">
          <p className="text-sm font-semibold text-foreground">
            Welcome to your Skill Passport
          </p>
          <p className="mt-0.5 text-sm text-muted">
            Here you can explore your skill scores, session progress,
            certifications, and innovations across all your enrolled courses.
            Select a course below to filter the view.
          </p>
        </div>

        {/* Course switcher */}
        {courses.length > 1 && (
          <div className="flex items-center gap-2">
            <label
              htmlFor="course-select"
              className="text-sm font-medium text-muted whitespace-nowrap"
            >
              Course
            </label>
            <select
              id="course-select"
              value={activeCourseId}
              onChange={(e) => handleCourseChange(e.target.value)}
              className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-lumi transition-colors"
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Main card */}
        <div className="rounded-xl border border-border bg-surface shadow-sm overflow-hidden">
          {/* Tab bar */}
          <div className="flex border-b border-border px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id === "sessions") setSelectedSkillId(null);
                }}
                className={`py-3 px-1 mr-6 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-lumi text-lumi"
                    : "border-transparent text-muted hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          {activeTab === "overview" ? (
            <>
              <div className="flex flex-col md:flex-row ">
                {/* Left pane */}
                <div
                  className={`flex-1 overflow-y-auto ${selectedEntry ? "md:max-w-[58%]" : ""}`}
                >
                  <div className="border-t border-border" />
                  <SkillList
                    categories={filteredCategories}
                    selectedSkillId={selectedSkillId}
                    onSelectSkill={handleSelectSkill}
                  />
                </div>

                {/* Right pane — skill detail */}
                {selectedEntry && (
                  <div className="md:w-[42%] md:border-l border-t md:border-t-0 border-border overflow-y-auto">
                    <SkillDetail
                      entry={selectedEntry}
                      onClose={() => setSelectedSkillId(null)}
                      sessionFeedbackMap={sessionFeedbackMap}
                    />
                  </div>
                )}
              </div>

              <div className="border-t border-border" />
              <CertificationsSection />
              <div className="border-t border-border" />
              <InnovationsSection />
            </>
          ) : (
            <SessionTimeline
              courses={courses}
              categories={filteredCategories}
              activeCourseId={activeCourseId}
            />
          )}
        </div>
      </div>
    </div>
  );
}
