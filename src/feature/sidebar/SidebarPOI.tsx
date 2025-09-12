import { useAtom } from "jotai";
import {
  poiServiceOnAtom,
  poiTransitOnAtom,
  poiSchoolOnAtom,
  poiShoppingOnAtom,
} from "@/atom/LayerAtom";

import { ChevronDown, Eye, EyeOff } from "lucide-react";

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
    <div>
      <div className="p-2 w-full border-b-[1px] border-foreground">
        <span>Point of Interest</span>
      </div>
      <div className="grid grid-cols-1 gap-3 p-3">
        {poiOptions.map((option) => (
          <div
            key={option.label}
            className={`flex items-center gap-2 cursor-pointer text-xs font-light border border-primary p-2`}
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

export default SidebarPOI;
