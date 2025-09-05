import { useAtom } from "jotai";
import { mapTileActiveAtom } from "@/atom/LayerAtom";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const imageryOptions = [
  { label: "Light", value: "dataviz-light" },
  { label: "Dark", value: "dataviz-dark" },
  { label: "Satellite", value: "satellite" },
  { label: "Dataviz", value: "dataviz" },
  // { label: "OpenLayers", value: "ol" },
  // { label: "Google Maps", value: "google" },
];

const SidebarImageryOptions = () => {
  const [mapTileActive, setMapTileActive] = useAtom(mapTileActiveAtom);

  return (
    <Accordion defaultValue="imagery-options" type="single" collapsible>
      <AccordionItem value="imagery-options">
        <AccordionTrigger className="font-light py-3">
          Imagery Options
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid grid-cols-2 gap-2 px-1">
            {imageryOptions.map((option) => (
              <label
                key={option.value}
                className="flex items-center gap-2 cursor-pointer text-xs font-light"
              >
                <input
                  type="radio" // 👈 radio makes sense since only one mapTileActive at a time
                  name="imagery"
                  value={option.value}
                  checked={mapTileActive === option.value}
                  onChange={() => setMapTileActive(option.value)}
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

export default SidebarImageryOptions;
