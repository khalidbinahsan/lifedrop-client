"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false } },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          style: { borderRadius: "14px", background: "#24161a", color: "#fff", fontSize: "14px" },
          success: { iconTheme: { primary: "#0f7a62", secondary: "#fff" } },
          error: { iconTheme: { primary: "#e04a5f", secondary: "#fff" } },
        }}
      />
    </QueryClientProvider>
  );
}
