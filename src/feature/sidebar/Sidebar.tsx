import { useAtomValue } from "jotai";
import SidebarCurrentCyclingConditions from "./SidebarCurrentCyclingConditions";
import SidebarImageryOptions from "./SidebarImageryOptions";
import SidebarPOI from "./SidebarPOI";
import SidebarTab from "./SidebarTab";
import { sidebarActiveAtom } from "@/atom/GeneralAtom";
import SidebarNetwork from "./SidebarNetwork";
import SidebarDensity from "./SidebarDensity";
import SidebarBikeSpot from "./SidebarBikeSpot";

const Sidebar = () => {
  const sidebarActive = useAtomValue<string>(sidebarActiveAtom);
  return (
    <div className="relative">
      {/* Sidebar */}
      <div
        style={{ height: "calc(100vh - 35px)" }}
        className="flex sidebar border-r-[1px] border-foreground z-20"
      >
        <SidebarTab />
        <div className="w-full">
          {sidebarActive === "img" && <SidebarImageryOptions />}
          {sidebarActive === "cc" && <SidebarCurrentCyclingConditions />}
          {sidebarActive === "poi" && <SidebarPOI />}
          {sidebarActive === "network" && <SidebarNetwork />}
          {sidebarActive === "density" && <SidebarDensity />}
          {sidebarActive === "bikespot" && <SidebarBikeSpot />}{" "}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
