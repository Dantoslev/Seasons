import { useEffect } from "react";
import LandingPage from "@/pages/LandingPage";

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return <LandingPage />;
}

export default App;
