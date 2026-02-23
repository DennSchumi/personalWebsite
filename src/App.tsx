import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/homepage";
import ImpressumPage from "./pages/ImpressumPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/impressum" element={<ImpressumPage />} />
    </Routes>
  );
}
