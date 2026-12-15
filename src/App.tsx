import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import ScrollToTop from "@/components/common/ScrollToTop";
import AppRoutes from "@/routes/AppRoutes";
import { useUiStore } from "@/stores/uiStore";

const App = () => {
  const theme = useUiStore((s) => s.theme);
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
      <Toaster position="top-center" theme={theme} richColors closeButton toastOptions={{ style: { fontFamily: "var(--font-sans)" } }} />
    </BrowserRouter>
  );
};

export default App;
