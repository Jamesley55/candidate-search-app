import { NextRequest, NextResponse } from "next/server";
import { searchCandidates, parseNaturalLanguageQuery } from "@/lib/search";
import type { SearchFilters } from "@/types/candidate";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    let filters: SearchFilters = body;

    // If there's a natural language query, parse it to extract filters
    if (body.query && typeof body.query === "string") {
      const parsedFilters = parseNaturalLanguageQuery(body.query);
      // Merge parsed filters with any explicit filters
      filters = { ...parsedFilters, ...body };
    }

    const results = searchCandidates(filters);

    return NextResponse.json({
      success: true,
      results,
      count: results.length,
    });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to search candidates",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

