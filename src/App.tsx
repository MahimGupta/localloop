import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LayoutGroup } from "motion/react";
import { StoreProvider } from "./store";
import { Showroom } from "./components/Showroom";
import { Home } from "./pages/Home";
import { Trade } from "./pages/Trade";
import { Profile } from "./pages/Profile";
import { Desk } from "./pages/Desk";
import { Job } from "./pages/Job";

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <LayoutGroup>
          <Showroom />
          <div className="h-full">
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
