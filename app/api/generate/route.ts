import { NextResponse } from "next/server";
import { generationSchema, runSeoAgent } from "@/lib/seoAgent";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = generationSchema.safeParse({
      ...payload,
      wordCountGoal: Number(payload?.wordCountGoal ?? 1200)
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.format()
        },
        { status: 400 }
      );
    }

    const result = runSeoAgent(parsed.data);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Generation error", error);
    return NextResponse.json(
      { error: "Unexpected error. Please try again." },
      { status: 500 }
    );
  }
}
