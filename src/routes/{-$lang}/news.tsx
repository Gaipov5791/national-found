import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/{-$lang}/news")({
  component: NewsLayout,
});

function NewsLayout() {
  return <Outlet />;
}
