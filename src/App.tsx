import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { LayoutGroup } from "motion/react";
import { StoreProvider, useStore } from "./store";
import { skins } from "./skin";
import { Showroom } from "./components/Showroom";
import { Home } from "./pages/Home";
import { Trade } from "./pages/Trade";
import { Profile } from "./pages/Profile";
import { Desk } from "./pages/Desk";
import { Job } from "./pages/Job";

function Look() {
  const { skin } = useStore();
  useEffect(() => {
    document.documentElement.style.setProperty("--color-signal", skins[skin].signal);
  }, [skin]);
  return null;
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Look />
        <LayoutGroup>
          <Showroom />
          <div className="h-full pl-3">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/desk" element={<Desk />} />
              <Route path="/job/:id" element={<Job />} />
              <Route path="/t/:trade" element={<Trade />}>
                <Route path=":id" element={<Profile />} />
              </Route>
              <Route path="*" element={<Home />} />
            </Routes>
          </div>
        </LayoutGroup>
      </BrowserRouter>
    </StoreProvider>
  );
}
