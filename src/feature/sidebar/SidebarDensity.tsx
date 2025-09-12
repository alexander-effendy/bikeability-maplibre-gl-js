import { useAtom } from "jotai";
import { jobDensityOnAtom, populationDensityOnAtom } from "@/atom/LayerAtom";
import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { useEffect } from "react";

const SidebarDensity = () => {
  const [populationDensityOn, setPopulationDensityOn] = useAtom(
    populationDensityOnAtom,
  );
  const [jobDensityOn, setJobDensityOn] = useAtom(jobDensityOnAtom);

  const density = [
    {
      label: "Population Density",
      checked: populationDensityOn,
      setChecked: setPopulationDensityOn,
    },
    {
      label: "Job Density",
      checked: jobDensityOn,
      setChecked: setJobDensityOn,
    },
  ];

  useEffect(() => {
    console.log(jobDensityOn);
  }, [jobDensityOn]);

  return (
    <div>
      <div className="p-2 w-full border-b-[1px] border-foreground">
        <span>Current Cycling Conditions</span>
      </div>
      <div className="grid grid-cols-1 gap-3 p-3">
        {density.map((option) => (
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

export default SidebarDensity;
