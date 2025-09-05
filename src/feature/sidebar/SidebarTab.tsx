import { Button } from "@/components/ui/button";
import { useAtom } from "jotai";
import { sidebarActiveAtom } from "@/atom/GeneralAtom";

const SidebarTab = () => {
  const [sidebarActive, setSidebarActive] = useAtom<string>(sidebarActiveAtom);
  return (
    <div className="flex border border-sidebar-border rounded-t-[15px]">
      <Button
        onClick={() => setSidebarActive("layers")}
        className={`font-light rounded-[0px] rounded-tl-[15px] text-xs ${sidebarActive === "layers" ? "bg-stone-300 text-foreground" : "bg-gray-200 text-gray-700"} w-1/2`}
      >
        Current Conditions
      </Button>
      <Button
        onClick={() => setSidebarActive("modelling")}
        className={`font-light rounded-[0px] rounded-tr-[15px] text-xs ${sidebarActive === "modelling" ? "bg-stone-300 text-foreground" : "bg-gray-200 text-gray-700"} w-1/2`}
      >
        Create Changes
      </Button>
    </div>
  );
};

export default SidebarTab;
