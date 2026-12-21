"use client";

import { useState } from "react";
import { Subject } from "@/types/subject";

interface Props {
  subjects: Subject[];
}

type Tab = "ongoing" | "completed";

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export default function SubjectsTable({ subjects }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("ongoing");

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
      count: ongoingSubjects.length,
    },
    {
      id: "completed" as const,
      label: "Đã hoàn thành",
      count: completedSubjects.length,
    },
  ];

  return (
    <section>
      {/* Tabs */}
      <div className="mb-6 flex gap-6 border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            aria-pressed={activeTab === tab.id}
            className={`border-b-2 px-3 pb-3 text-sm font-medium
              transition-colors ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-900"
              }
            `}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Table */}
      {displayedSubjects.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-12 text-center text-gray-500">
          {activeTab === "completed"
            ? "Chưa có môn học đã hoàn thành"
            : "Chưa có môn học"}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full min-w-[1100px] text-left text-sm">
            <thead className="bg-gray-100 text-gray-600">
              <tr>
                {[
                  "Môn học",
                  "Giảng viên",
                  "Phòng học",
                  "Lịch học",
                  "Thời gian học",
                  "Lịch thi",
                  "Tài liệu",
                  "Ghi chú",
                ].map((header) => (
                  <th
                    key={header}
                    className="px-4 py-4 font-semibold"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {displayedSubjects.map((subject, index) => (
                <tr
                  key={`${subject.subject_code}-${index}`}
                  className="transition-colors hover:bg-gray-50"
                >
                  {/* Môn học */}
                  <td className="px-4 py-4">
                    <p className="font-semibold text-gray-900">
                      {subject.subject_name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {subject.subject_code}
                    </p>
                  </td>

                  {/* Giảng viên */}
                  <td className="px-4 py-4 text-gray-700">
                    {subject.lecturer || "—"}
                  </td>

                  {/* Phòng học */}
                  <td className="px-4 py-4">
                    <span className="rounded-md bg-gray-100 px-2 py-1 text-gray-700">
                      {subject.room || "—"}
                    </span>
                  </td>

                  {/* Lịch học */}
                  <td className="px-4 py-4">
                    {subject.schedule || "—"}
                  </td>

                  {/* Thời gian học */}
                  <td className="px-4 py-4 whitespace-nowrap">
                    <p>{subject.start_date || "—"}</p>
                    <p className="text-gray-500">
                      {subject.end_date || "—"}
                    </p>
                  </td>

                  {/* Lịch thi */}
                  <td className="px-4 py-4">
                    {subject.exam_date ? (
                      <>
                        <p className="font-medium text-gray-900">
                          {subject.exam_date}
                        </p>

                        <p className="text-gray-500">
                          {[
                            subject.exam_time,
                            subject.exam_room,
                          ]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </>
                    ) : (
                      <span className="rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-700">
                        Chưa có lịch thi
                      </span>
                    )}
                  </td>

                  {/* Tài liệu */}
                  <td className="px-4 py-4 whitespace-nowrap">
                    {isValidUrl(subject.material_folder_url) ? (
                      <a
                        href={subject.material_folder_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-blue-600 hover:underline"
                      >
                        Xem tài liệu
                      </a>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>

                  {/* Ghi chú */}
                  <td className="px-4 py-4 text-gray-500">
                    {subject.notes || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}