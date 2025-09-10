import { useAtom } from "jotai";
import {
  poiServiceOnAtom,
  poiTransitOnAtom,
  poiSchoolOnAtom,
  poiShoppingOnAtom,
} from "@/atom/LayerAtom";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SidebarPOI = () => {
  // ✅ use your POI atoms
  const [poiServiceOn, setPoiServiceOn] = useAtom(poiServiceOnAtom);
  const [poiTransitOn, setPoiTransitOn] = useAtom(poiTransitOnAtom);
  const [poiSchoolOn, setPoiSchoolOn] = useAtom(poiSchoolOnAtom);
  const [poiShoppingOn, setPoiShoppingOn] = useAtom(poiShoppingOnAtom);

  const poiOptions = [
    { label: "Service", checked: poiServiceOn, setChecked: setPoiServiceOn },
    { label: "Transit", checked: poiTransitOn, setChecked: setPoiTransitOn },
    { label: "School", checked: poiSchoolOn, setChecked: setPoiSchoolOn },
    { label: "Shopping", checked: poiShoppingOn, setChecked: setPoiShoppingOn },
  ];

  return (
    <Accordion defaultValue="poi" type="single" collapsible>
      <AccordionItem value="poi">
        <AccordionTrigger className="font-light py-3">
          Points of interest
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-1 gap-2 px-1">
            {poiOptions.map((option) => (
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

export default SidebarPOI;
