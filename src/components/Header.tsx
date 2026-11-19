import React from "react";
import SettingsModal from "./Header/SettingsModal";
import { DesktopHeader } from "./Header/DesktopHeader";
import { MobileHeader } from "./Header/MobileHeader";

export const Header = () => {
  return (
    <>
      <div
        id="portfolio-parent"
        className="sticky md:static top-0 z-50 w-full transition-transform"
      >
        {/* Mobile — custom premium header */}
        <MobileHeader />

        {/* Desktop — open bar at the top, floating pill once scrolled */}
        <DesktopHeader />
      </div>
      <SettingsModal />
    </>
  );
};
