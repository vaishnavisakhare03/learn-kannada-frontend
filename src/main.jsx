import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App.jsx";
import "./index.css";

// The alphabet rarely changes, so cache API responses for a long time.
// The free API server sleeps when idle and needs up to a minute to wake up,
// so failed requests are retried patiently (3s, 6s, 12s, 20s) before showing an error.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 60,
      retry: 4,
      retryDelay: (attempt) => Math.min(3000 * 2 ** attempt, 20000),
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
