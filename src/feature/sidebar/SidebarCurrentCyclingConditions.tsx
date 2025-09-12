import { useAtom } from "jotai";
import {
  cyclingMetricsOnAtom,
  severeCyclingCrashesOnAtom,
} from "@/atom/LayerAtom";
import { ChevronDown, Eye, EyeOff } from "lucide-react";

const SidebarCurrentCyclingConditions = () => {
  const [cyclingMetricsOn, setCyclingMetricsOn] = useAtom(cyclingMetricsOnAtom);
  const [severeCyclingCrashesOn, setSevereCyclingCrashesOn] = useAtom(
    severeCyclingCrashesOnAtom,
  );

  const currentCyclingConditions = [
    {
      label: "Cycling Metrics",
      checked: cyclingMetricsOn,
      setChecked: setCyclingMetricsOn,
    },
    {
      label: "Severe Cycling Crashes",
      checked: severeCyclingCrashesOn,
      setChecked: setSevereCyclingCrashesOn,
    },
  ];

  return (
    <div>
      <div className="p-2 w-full border-b-[1px] border-foreground">
        <span>Current Cycling Conditions</span>
      </div>
      <div className="grid grid-cols-1 gap-3 p-3">
        {currentCyclingConditions.map((option) => (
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

export default SidebarCurrentCyclingConditions;
