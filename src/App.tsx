import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LayoutGroup } from "motion/react";
import { StoreProvider } from "./store";
import { Home } from "./pages/Home";
import { Trade } from "./pages/Trade";
import { Profile } from "./pages/Profile";

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <LayoutGroup>
          <div className="h-full">
            <Routes>
              <Route path="/" element={<Home />} />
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
