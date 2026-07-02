import { Outlet, createFileRoute } from "@tanstack/react-router";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const Route = createFileRoute("/(website)")({
  component: WebsiteLayout,
});

function WebsiteLayout() {
  return (
    <>
      <Header />

      <main className="min-h-screen">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}