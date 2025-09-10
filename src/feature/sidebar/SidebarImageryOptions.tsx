import { useAtom } from "jotai";
import { mapTileActiveAtom } from "@/atom/LayerAtom";
import { Separator } from "@/components/ui/separator";

const imageryOptions = [
  {
    label: "DATAVIZ LIGHT",
    value: "dataviz-light",
    description:
      "Clean light basemap optimized for data overlays. High contrast roads and labels with minimal visual noise; ideal for analysis and presentations in bright environments.",
  },
  {
    label: "DATAVIZ DARK",
    value: "dataviz-dark",
    description:
      "Dark-themed basemap that lets colorful data layers pop. Reduced glare and subdued labels; great for night mode and dashboards.",
  },
  {
    label: "SATELLITE",
    value: "satellite",
    description:
      "High-resolution aerial imagery showing real-world terrain, buildings, and vegetation. Useful for verifying bike paths and on-the-ground context; labels may be minimal.",
  },
  {
    label: "DATAVIZ",
    value: "dataviz",
    description:
      "Balanced general-purpose basemap with subtle colors and clear typography. Good default for exploring data without overpowering your layers.",
  },
  // { label: "OpenLayers", value: "ol" },
  // { label: "Google Maps", value: "google" },
];

const SidebarImageryOptions = () => {
  const [mapTileActive, setMapTileActive] = useAtom(mapTileActiveAtom);

  return (
    <div>
      <div className="p-2 w-full border-b-[1px] border-stone-800">
        <span>Imagery Options</span>
      </div>
      <div className="flex flex-col">
        {imageryOptions.map((option) => (
          <label
            key={option.value}
            onClick={() => setMapTileActive(option.value)}
            className={`flex flex-col items-start gap-2 pt-2 cursor-pointer hover:bg-muted-foreground font-light`}
          >
            <div className="flex items-center w-full px-2">
              <span className="text-sm flex-1">{option.label}</span>
              {mapTileActive === option.value && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="w-4 h-4 text-emerald-600"
                >
                  <path
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </div>
            <span className="text-xs px-2">{option.description}</span>
            <Separator className="bg-stone-800" />
          </label>
        ))}
      </div>
    </div>
  );
};

export default SidebarImageryOptions;
