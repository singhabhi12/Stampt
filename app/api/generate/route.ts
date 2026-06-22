import { auth } from "@clerk/nextjs/server";
import { generateStamp } from "@/lib/generate";

export const maxDuration = 120;

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { image, inkFamily, themeId, labels } = await request.json();

    if (!image) {
      return Response.json({ error: "No image provided" }, { status: 400 });
    }

    const base64 = image.replace(/^data:image\/\w+;base64,/, "");
    const finalImageUrl = await generateStamp(base64, inkFamily, themeId, labels);

    return Response.json({ finalImageUrl });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Generation failed";
    console.error("[generate]", err);
    return Response.json(
      { error: message },
      { status: message.includes("OPENAI_API_KEY") ? 503 : 500 }
    );
  }
}
