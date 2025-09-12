import { useAtom } from "jotai";
import {
  roadNetworkCyclingOnAtom,
  roadNetworkIslandOnAtom,
  roadNetworkOnAtom,
} from "@/atom/LayerAtom";
import { ChevronDown, Eye, EyeOff } from "lucide-react";

const SidebarNetwork = () => {
  const [roadNetworkOn, setRoadNetworkOn] = useAtom<boolean>(roadNetworkOnAtom);
  const [roadNetworkCyclingOn, setRoadNetworkCyclingOn] = useAtom<boolean>(
    roadNetworkCyclingOnAtom,
  );
  const [roadNetworkIslandOn, setRoadNetworkIslandOn] = useAtom<boolean>(
    roadNetworkIslandOnAtom,
  );
  const roadNetworks = [
    {
      label: "Road Network",
      checked: roadNetworkOn,
      setChecked: setRoadNetworkOn,
    },
    {
      label: "Existing Cycling Infrastructure",
      checked: roadNetworkCyclingOn,
      setChecked: setRoadNetworkCyclingOn,
    },
    {
      label: "Cycleway Network Connectivity",
      checked: roadNetworkIslandOn,
      setChecked: setRoadNetworkIslandOn,
    },
  ];

  return (
    <div>
      <div className="p-2 w-full border-b-[1px] border-foreground">
        <span>Road Networks</span>
      </div>
      <div className="grid grid-cols-1 gap-3 p-3">
        {roadNetworks.map((option) => (
          <div
            key={option.label}
            className="flex items-center gap-2 cursor-pointer text-xs font-light border border-primary p-2"
          >
            {option.checked ? (
              <Eye
                onClick={() => option.setChecked(!option.checked)}
                className="w-4 h-4"
              />
            ) : (
              <EyeOff
                onClick={() => option.setChecked(!option.checked)}
                className="w-4 h-4"
              />
            )}
            <span className="ml-2">{option.label}</span>
            <ChevronDown className="ml-auto" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SidebarNetwork;
