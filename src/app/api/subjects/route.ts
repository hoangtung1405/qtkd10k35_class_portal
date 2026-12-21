import { getSheetData } from "@/lib/google_sheets";

export async function GET() {
  // Endpoint thử nghiệm, chỉ chạy trên local development.
  if (process.env.NODE_ENV !== "development") {
    console.log("Access denied: This endpoint is only available in development mode.");
    return Response.json(
      { error: "Not found" },
      { status: 404 }
    );
  }

  try {
    const data = await getSheetData("Subjects!A1:L");

    return Response.json({
      success: true,
      message: "Data fetched successfully",
      rowCount: Math.max(0, data.length - 1),
    });
  } catch (error) {
    console.error(
      "Google Sheets error:",
      error instanceof Error ? error.message : error
    );

    return Response.json(
      { success: false, error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}

// export async function GET() {
//   console.log("API endpoint is working");

//   return Response.json({
//     success: true,
//     message: "Backend is working",
//   });
// }