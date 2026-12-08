import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // Canonicals + sitemap use trailing slashes; default 'never' 307-redirects
    // them, which breaks Google indexing ("Redirect error").
    trailingSlash: "always",
  });

  return router;
};
