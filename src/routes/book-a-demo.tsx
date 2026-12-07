import { createFileRoute, redirect } from "@tanstack/react-router";

// Short link for emailers: lands on the home page with the Book a demo pop-up open.
export const Route = createFileRoute("/book-a-demo")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ href: "/?demo=open" });
  },
});
