import { useAtomValue } from "jotai";
import SidebarCurrentCyclingConditions from "./SidebarCurrentCyclingConditions";
import SidebarImageryOptions from "./SidebarImageryOptions";
import SidebarPOI from "./SidebarPOI";
import SidebarTab from "./SidebarTab";
import { sidebarActiveAtom } from "@/atom/GeneralAtom";

const Sidebar = () => {
  const sidebarActive = useAtomValue<string>(sidebarActiveAtom);
  return (
    <div className="relative">
      {/* Sidebar */}
      <div
        style={{ height: "calc(100vh - 35px)" }}
        className="flex sidebar w-[350px] border-r-[1px] border-stone-800 z-20"
      >
        <SidebarTab />
        <div className="w-full">
          {sidebarActive === "img" && <SidebarImageryOptions />}
          {sidebarActive === "cc" && <SidebarCurrentCyclingConditions />}
          {sidebarActive === "poi" && <SidebarPOI />}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
