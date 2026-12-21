import { Suspense } from "react";
import { connection } from "next/server";
import { GraduationCap } from "lucide-react";

import { getSheetData } from "@/lib/google_sheets";
import SubjectsTable from "@/components/subjects-table";
import type { Subject } from "@/types/subject";

async function SubjectsData() {
  await connection();

  try {
    const data = await getSheetData("Subjects!A1:I");

    const [headers = [], ...rows] = data;

    const columnIndex = new Map<string, number>(
      headers.map((header, index) => [
        String(header).trim(),
        index,
      ])
    );

    const subjects: Subject[] = rows
      .map((row) => {
        const get = (key: string): string => {
          const index = columnIndex.get(key);

          return index === undefined
            ? ""
            : String(row[index] ?? "").trim();
        };

        return {
          subject_code: get("subject_code"),
          subject_name: get("subject_name"),
          lecturer: get("lecturer"),
          room: get("room"),
          schedule: get("schedule"),
          study_material_folder_url: get(
            "study_material_folder_url"
          ),
          exam_material_folder_url: get(
            "exam_material_folder_url"
          ),
          notes: get("notes"),
          end_date: get("end_date"),
        };
      })
      .filter((subject) => subject.subject_name !== "");

    return <SubjectsTable subjects={subjects} />;
  } catch (error) {
    console.error(
      "Failed to load subjects:",
      error instanceof Error ? error.message : String(error)
    );

    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
        Không thể tải dữ liệu môn học. Vui lòng thử lại.
      </div>
    );
  }
}

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      {/* Header */}
      <header className="border-b border-blue-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-6">
          <div className="rounded-xl bg-blue-600 p-3 text-white shadow-sm">
            <GraduationCap size={30} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight text-blue-900">
              QTKD10K35
            </h1>

            <p className="text-sm text-slate-500">
              Cổng thông tin học tập
            </p>
          </div>
        </div>

        <div className="h-1 bg-gradient-to-r from-blue-500 via-blue-300 to-pink-400" />
      </header>

      {/* Main content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Suspense
          fallback={
            <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-8 text-slate-500">
              Đang tải dữ liệu môn học...
            </div>
          }
        >
          <SubjectsData />
        </Suspense>
      </div>
    </main>
  );
}