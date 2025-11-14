"use server";

type ResourceType = "image" | "video";

export async function getMedia({
  resourceType,
  folder,
  maxResults = 30,
  nextCursor,
}: {
  resourceType?: ResourceType;
  folder: string;
  maxResults?: number;
  nextCursor?: string | null;
}) {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error("Cloudinary environment variables are missing");
  }

  const authString = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
  const url = `https://api.cloudinary.com/v1_1/${cloudName}/resources/search`;

  const expressions: string[] = [`folder="${folder}"`, `type:upload`];

  if (resourceType) {
    expressions.push(`resource_type:${resourceType}`);
  }

  // Add the aspect ratio limit only if resourceType is "video"
  if (resourceType === "video") {
    expressions.push(`aspect_ratio:[0 TO 0.999]`);
  }

  const expression = expressions.join(" AND ");

  const body: {
    expression: string;
    max_results: number;
    next_cursor?: string;
  } = {
    expression: expression,
    max_results: maxResults,
  };

  if (nextCursor) {
    body.next_cursor = nextCursor;
  }

  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Basic ${authString}`,
    },
    body: JSON.stringify(body),
    next: { revalidate: 60 },
  };

  try {
    const res = await fetch(url, options);

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(
        `Failed to fetch Cloudinary media: ${errorData.error.message}`,
      );
    }

    const data = await res.json();
    return {
      media: data.resources,
      nextCursor: data.next_cursor || null,
      totalCount: data.total_count,
    };
  } catch (err) {
    console.error(err);
    if (err instanceof Error) {
      throw new Error(`An error occurred: ${err.message}`);
    }
    throw new Error("An unknown error occurred while fetching media.");
  }
}
