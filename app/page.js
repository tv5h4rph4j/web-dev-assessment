import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { pageMock } from "@/mocks/page";

export default async function HomePage() {
  const client = createClient();
  let slices = pageMock;

  try {
    const page = await client.getSingle("page");
    if (page?.data?.slices?.length) {
      slices = page.data.slices;
    }
  } catch (e) {
    // No connected Prismic repository yet (or network error) —
    // fall back to local mock content for development.
    slices = pageMock;
  }

  return (
      <main>
        <SliceZone slices={slices} components={components} />
      </main>
  );
}