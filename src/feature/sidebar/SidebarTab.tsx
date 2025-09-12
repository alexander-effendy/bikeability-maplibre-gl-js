import { Button } from "@/components/ui/button";
import { useAtom } from "jotai";
import { isDarkModeAtom, sidebarActiveAtom } from "@/atom/GeneralAtom";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  Earth,
  Bike,
  MapPinned,
  Hotel,
  LineSquiggle,
  Signal,
  Calculator,
  Moon,
  Sun,
  Circle,
} from "lucide-react";
import { useEffect } from "react";

const SidebarTab = () => {
  const [sidebarActive, setSidebarActive] = useAtom<string>(sidebarActiveAtom);
  const [isDarkMode, setIsDarkMode] = useAtom<boolean>(isDarkModeAtom);

  useEffect(() => {
    console.log(isDarkMode);
  }, [isDarkMode]);

  return (
    <div
      style={{ height: "calc(100vh - 49.5px)" }}
      className="flex flex-col justify-between border-r border-foreground"
    >
      <div className="flex flex-col">
        {/* part 1 */}
        <div className="flex flex-col">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setSidebarActive("img")}
                className={`font-light text-xs ${sidebarActive === "img" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-sidebar-border`}
              >
                <Earth />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Imagery Options</TooltipContent>
          </Tooltip>
        </div>

        {/* part 2 */}
        <div className="flex flex-col">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setSidebarActive("cc")}
                className={`font-light text-xs ${sidebarActive === "cc" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-sidebar-border`}
              >
                <Bike />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Cycling Conditions</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setSidebarActive("network")}
                className={`font-light text-xs ${sidebarActive === "network" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-sidebar-border`}
              >
                <LineSquiggle />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Network Layers</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setSidebarActive("density")}
                className={`font-light text-xs ${sidebarActive === "density" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-sidebar-border`}
              >
                <Signal />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Density Layers</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setSidebarActive("poi")}
                className={`font-light text-xs ${sidebarActive === "poi" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-sidebar-border`}
              >
                <MapPinned />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Points of Interest</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setSidebarActive("bikespot")}
                className={`font-light text-xs ${sidebarActive === "bikespot" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-sidebar-border`}
              >
                <Circle />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">BikeSpot</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setSidebarActive("accessibility")}
                className={`font-light text-xs ${sidebarActive === "accessibility" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-sidebar-border`}
              >
                <Hotel />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Accessibility</TooltipContent>
          </Tooltip>
        </div>

        {/* part 3 */}
        <div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={() => setSidebarActive("modelling")}
                className={`font-light text-xs ${sidebarActive === "modelling" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-sidebar-border`}
              >
                <Calculator />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">Modelling Tools</TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* dark / light mode toggle */}
      <div className="flex flex-col">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              className="bg-background hover:bg-sidebar-border text-card-foreground"
              onClick={() => {
                localStorage.setItem("theme", isDarkMode ? "dark" : "light");
                setIsDarkMode((prev) => !prev);
              }}
            >
              {isDarkMode ? <Moon /> : <Sun />}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">
            {isDarkMode ? "Dark Mode" : "Light Mode"}
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};

export default SidebarTab;
