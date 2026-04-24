import ErrorBoundary from "@screens/Home/Components/ErrorBoundary/ErrorBoundary";
import "./App.css";
import MainRoutes from "./MainRoutes";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "sonner";
import { CategoryProvider } from "./hooks/UseCategory";
import { socket } from "./Socket";
import { useEffect } from "react";
import { useChatStore } from "./components/Store/UseChatStore";
import { ZipCodeProvider } from "./hooks/UseZipCode";
import useUserStore from "./components/Store/UseAuthStore";
import AccessGuard from "./components/AccessGuard/Index";

const queryClient = new QueryClient();

function App() {
  const { initializeSocketListeners } = useChatStore();
  const { isLoggedIn } = useUserStore();

  useEffect(() => {
    if (isLoggedIn()) {
      socket.on("connect", () => {
        console.log("socket connected", socket.id);
      });
    }
    return () => {
      socket.off("connect");
    };
  }, [isLoggedIn()]);

  useEffect(() => {
    initializeSocketListeners();
  }, [initializeSocketListeners]);

  return (
    <ErrorBoundary>
      <AccessGuard>
        <ZipCodeProvider>
          <CategoryProvider>
            <QueryClientProvider client={queryClient}>
              <MainRoutes />
              <ReactQueryDevtools initialIsOpen={false} />
            </QueryClientProvider>
          </CategoryProvider>
        </ZipCodeProvider>
      </AccessGuard>
      <Toaster richColors position="top-right" duration={2000} />
    </ErrorBoundary>
  );
}

export default App;
