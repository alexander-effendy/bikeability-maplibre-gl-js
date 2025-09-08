import SidebarCurrentCyclingConditions from "./SidebarCurrentCyclingConditions";
import SidebarImageryOptions from "./SidebarImageryOptions";
import SidebarTab from "./SidebarTab";

const Sidebar = () => {
  return (
    <div className="sidebar fixed left-3 top-10 bottom-10 w-[350px] bg-white border border-sidebar-border rounded-[20px]">
      <SidebarTab />
      <div className="px-3">
        <SidebarImageryOptions />
        <SidebarCurrentCyclingConditions />
      </div>
    </div>
  );
};

export default Sidebar;
