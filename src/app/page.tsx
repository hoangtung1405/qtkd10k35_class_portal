import { Suspense } from "react";
import { connection } from "next/server";
import { getSheetData } from "@/lib/google_sheets";
import SubjectsTable from "@/components/subjects-table";
import { Subject } from "@/types/subject";

async function SubjectsData() {
  await connection();

  try {
    const data = await getSheetData("Subjects!A1:L");

    const [headers = [], ...rows] = data;

    const subjects = rows
      .filter((row) =>
        row.some((cell) => String(cell ?? "").trim() !== "")
      )
      .map((row) => {
        const subject = Object.fromEntries(
          headers.map((header, index) => [
            String(header).trim(),
            String(row[index] ?? ""),
          ])
        );

        return subject as unknown as Subject;
      });

    return <SubjectsTable subjects={subjects} />;
  } catch (error) {
    console.error(
      "Failed to load subjects:",
      error instanceof Error ? error.message : String(error)
    );

    return (
      <p className="rounded-lg bg-red-50 p-4 text-red-700">
        Không thể tải dữ liệu môn học. Vui lòng thử lại.
      </p>
    );
  }
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            QTKD10K35
          </h1>

          <p className="mt-2 text-gray-500">
            Thông tin môn học
          </p>
        </header>

        <Suspense fallback={<p>Đang tải dữ liệu...</p>}>
          <SubjectsData />
        </Suspense>
      </div>
    </main>
  );
}