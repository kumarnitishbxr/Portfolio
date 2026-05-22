import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import ScrollProgress from "./ScrollProgress";
import CustomCursor from "./CustomCursor";
import SoundToggle from "./SoundToggle";
import AmbientBackdrop from "./AmbientBackdrop";

export default function Layout() {
  return (
    <div className="relative overflow-hidden">
      <AmbientBackdrop />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <SoundToggle />
      <main className="relative z-10">
        <Outlet />
      </main>
    </div>
  );
}
