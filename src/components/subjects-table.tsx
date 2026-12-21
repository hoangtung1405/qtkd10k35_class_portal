
"use client";

import { useState } from "react";
import {
  BookOpen,
  CircleCheck,
  FolderOpen,
  FileText,
  ExternalLink,
  UserRound,
  MapPin,
  CalendarDays,
} from "lucide-react";

import type { Subject } from "@/types/subject";

type Tab = "ongoing" | "completed";

interface Props {
  subjects: Subject[];
}

/* =========================
   Material Link
========================= */

function MaterialLink({
  url,
  type,
}: {
  url: string;
  type: "study" | "exam";
}) {
  let validUrl = false;

  try {
    const parsed = new URL(url);
    validUrl =
      parsed.protocol === "https:" ||
      parsed.protocol === "http:";
  } catch {
    validUrl = false;
  }

  if (!validUrl) {
    return (
      <span className="text-xs text-slate-400">
        Chưa có
      </span>
    );
  }

  const isStudy = type === "study";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2
        whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium
        transition-colors ${
          isStudy
            ? "bg-blue-50 text-blue-700 hover:bg-blue-100"
            : "bg-pink-50 text-pink-700 hover:bg-pink-100"
        }`}
    >
      {isStudy ? (
        <FolderOpen size={16} />
      ) : (
        <FileText size={16} />
      )}

      {isStudy ? "Học tập" : "Ôn thi"}

      <ExternalLink size={12} />
    </a>
  );
}

/* =========================
   Desktop Table
========================= */

function DesktopTable({
  subjects,
}: {
  subjects: Subject[];
}) {
  const headers = [
    "Môn học",
    "Giảng viên",
    "Phòng học",
    "Lịch học",
    "Tài liệu học tập",
    "Tài liệu ôn thi",
  ];

  return (
    <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm md:block">
      <table className="w-full min-w-[960px] text-left text-sm">
        <thead className="border-b border-blue-100 bg-blue-50">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-5 py-4 font-semibold text-blue-900"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {subjects.map((subject, index) => (
            <tr
              key={`${subject.subject_code}-${index}`}
              className="transition-colors hover:bg-blue-50/30"
            >
              {/* Subject */}
              <td className="px-5 py-5">
                <p className="font-semibold text-slate-900">
                  {subject.subject_name}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {subject.subject_code}
                </p>

                {subject.notes && (
                  <p className="mt-2 text-xs text-slate-500">
                    {subject.notes}
                  </p>
                )}
              </td>

              {/* Lecturer */}
              <td className="px-5 py-5 text-slate-700">
                {subject.lecturer || "—"}
              </td>

              {/* Room */}
              <td className="px-5 py-5">
                <span className="whitespace-nowrap rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700">
                  {subject.room || "—"}
                </span>
              </td>

              {/* Schedule */}
              <td className="px-5 py-5 text-slate-700">
                {subject.schedule || "—"}
              </td>

              {/* Study materials */}
              <td className="px-5 py-5">
                <MaterialLink
                  url={subject.study_material_folder_url}
                  type="study"
                />
              </td>

              {/* Exam materials */}
              <td className="px-5 py-5">
                <MaterialLink
                  url={subject.exam_material_folder_url}
                  type="exam"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* =========================
   Mobile Card
========================= */

function SubjectCard({
  subject,
}: {
  subject: Subject;
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-blue-900">
          {subject.subject_name}
        </h2>

        <p className="mt-1 text-xs font-medium text-slate-400">
          {subject.subject_code}
        </p>
      </div>

      <div className="space-y-3 text-sm text-slate-700">
        <div className="flex items-center gap-3">
          <UserRound
            size={17}
            className="shrink-0 text-blue-500"
          />
          <span>{subject.lecturer || "Chưa cập nhật"}</span>
        </div>

        <div className="flex items-center gap-3">
          <MapPin
            size={17}
            className="shrink-0 text-blue-500"
          />
          <span>
            {subject.room
              ? `Phòng ${subject.room}`
              : "Chưa cập nhật"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <CalendarDays
            size={17}
            className="shrink-0 text-blue-500"
          />
          <span>{subject.schedule || "Chưa cập nhật"}</span>
        </div>
      </div>

      {subject.notes && (
        <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
          {subject.notes}
        </p>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs text-slate-500">
            Tài liệu học tập
          </p>

          <MaterialLink
            url={subject.study_material_folder_url}
            type="study"
          />
        </div>

        <div className="flex flex-col items-center gap-2">
          <p className="text-xs text-slate-500">
            Tài liệu ôn thi
          </p>

          <MaterialLink
            url={subject.exam_material_folder_url}
            type="exam"
          />
        </div>
      </div>
    </article>
  );
}

/* =========================
   Main Component
========================= */

export default function SubjectsTable({
  subjects,
}: Props) {
  const [activeTab, setActiveTab] =
    useState<Tab>("ongoing");

  // Chưa cần logic phân loại.
  const ongoingSubjects = subjects;
  const completedSubjects: Subject[] = [];

  const displayedSubjects =
    activeTab === "ongoing"
      ? ongoingSubjects
      : completedSubjects;

  const tabs = [
    {
      id: "ongoing" as const,
      label: "Đang học",
      icon: BookOpen,
      count: ongoingSubjects.length,
    },
    {
      id: "completed" as const,
      label: "Đã hoàn thành",
      icon: CircleCheck,
      count: completedSubjects.length,
    },
  ];

  return (
    <section>
      {/* Navigation tabs */}
      <div className="mb-6 flex gap-2 rounded-xl border border-slate-200 bg-white p-1.5 sm:inline-flex">
        {tabs.map(({ id, label, icon: Icon, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeTab === id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-1 items-center justify-center
              gap-2 whitespace-nowrap rounded-lg px-3 py-3
              text-sm font-semibold transition-all sm:px-5 ${
                activeTab === id
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
          >
            <Icon size={17} />

            {label}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeTab === id
                  ? "bg-blue-100 text-blue-700"
                  : "bg-slate-100 text-slate-500"
              }`}
            >
              {count}
            </span>
          </button>
        ))}
      </div>

      {/* Empty state */}
      {displayedSubjects.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
          <CircleCheck
            size={42}
            strokeWidth={1.5}
            className="text-pink-300"
          />

          <p className="font-medium text-slate-600">
            {activeTab === "completed"
              ? "Chưa có môn học đã hoàn thành"
              : "Chưa có môn học"}
          </p>
        </div>
      ) : (
        <>
          {/* Desktop */}
          <DesktopTable subjects={displayedSubjects} />

          {/* Mobile */}
          <div className="grid gap-4 sm:grid-cols-2 md:hidden">
            {displayedSubjects.map((subject, index) => (
              <SubjectCard
                key={`${subject.subject_code}-${index}`}
                subject={subject}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
