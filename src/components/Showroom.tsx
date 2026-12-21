import { useNavigate } from "react-router-dom";
import { skins } from "../skin";
import { useStore } from "../store";

export function Showroom() {
  const { role, setRole, skin, setSkin } = useStore();
  const look = skins[skin];
  const navigate = useNavigate();
  return (
    <div className="fixed right-3 top-3 z-50 flex items-center border border-ink bg-paper text-sm">
      <button
        type="button"
        onClick={() => setSkin(skin === "birch" ? "harbor" : "birch")}
        aria-label={`Sample city ${look.city}. Click to switch.`}
        className="px-3 py-2"
      >
        {look.city}
      </button>
      <span className="px-2 text-[10px] uppercase tracking-[0.16em] text-mist">Showroom</span>
      <button
        type="button"
        onClick={() => {
          setRole("maya");
          navigate("/");
        }}
        className={`px-3 py-2 ${role === "maya" ? "bg-ink text-paper" : ""}`}
      >
        Maya
      </button>
      <button
        type="button"
        onClick={() => {
          setRole("elena");
          navigate("/desk");
        }}
        className={`px-3 py-2 ${role === "elena" ? "bg-ink text-paper" : ""}`}
      >
        Elena
      </button>
    </div>
  );
}
