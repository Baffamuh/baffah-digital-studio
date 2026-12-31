import { getRouteApi } from "@tanstack/react-router";

import { contentText, type ContentKey } from "@/lib/site-content";

const rootRoute = getRouteApi("__root__");

/** The administrator's wording for a piece of public text, or the original. */
export function useSiteText() {
  const content = rootRoute.useLoaderData()?.content ?? {};
  return (key: ContentKey) => contentText(content, key);
}
