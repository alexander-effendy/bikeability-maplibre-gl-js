import { useAtom } from "jotai";
import {
  cyclingMetricsOnAtom,
  severeCyclingCrashesOnAtom,
} from "@/atom/LayerAtom";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SidebarCurrentCyclingConditions = () => {
  // ✅ call hooks at top level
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
    <Accordion defaultValue="cycling-conditions" type="single" collapsible>
      <AccordionItem value="cycling-conditions">
        <AccordionTrigger className="font-light py-3">
          Current Conditions
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 gap-2 px-1">
            {currentCyclingConditions.map((option) => (
              <label
                key={option.label}
                className="flex items-center gap-2 cursor-pointer text-xs font-light"
              >
                <input
                  type="checkbox"
                  checked={option.checked}
                  onChange={(e) => option.setChecked(e.target.checked)}
                  className="cursor-pointer size-3"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default SidebarCurrentCyclingConditions;
