import { NextRequest, NextResponse } from "next/server";
import { Event } from "@/database";
import connectToDatabase from "@/lib/mongodb";

interface RouteContext {
  params: Promise<{ slug: string }>;
}

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * GET /api/events/[slug]
 * Fetches a single event by its unique URL slug.
 */
export async function GET(_req: NextRequest, context: RouteContext) {
  try {
    const { slug } = await context.params;
    const normalizedSlug = slug?.trim().toLowerCase();

    if (!normalizedSlug || !SLUG_REGEX.test(normalizedSlug)) {
      return NextResponse.json(
        { message: "Invalid or missing event slug." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const event = await Event.findOne({ slug: normalizedSlug }).lean();

    if (!event) {
      return NextResponse.json(
        { message: `Event with slug "${normalizedSlug}" not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Event fetched successfully.", event },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to fetch event by slug:", error);
    return NextResponse.json(
      {
        message: "Failed to fetch event.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
