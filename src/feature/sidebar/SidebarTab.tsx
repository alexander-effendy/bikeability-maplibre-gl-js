import { Button } from "@/components/ui/button";
import { useAtom } from "jotai";
import { isDarkModeAtom, sidebarActiveAtom } from "@/atom/GeneralAtom";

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
      className="flex flex-col justify-between border-r border-sidebar-border"
    >
      <div className="flex flex-col">
        {/* parts */}

        {/* part 1 */}
        <div className="flex flex-col">
          <Button
            onClick={() => setSidebarActive("img")}
            className={`font-light text-xs ${sidebarActive === "img" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-muted-foreground`}
          >
            <Earth />
          </Button>
        </div>
        {/* part 2 */}
        <div className="flex flex-col">
          <Button
            onClick={() => setSidebarActive("cc")}
            className={`font-light text-xs ${sidebarActive === "cc" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-muted-foreground`}
          >
            <Bike />
          </Button>
          <Button
            onClick={() => setSidebarActive("poi")}
            className={`font-light text-xs ${sidebarActive === "poi" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-muted-foreground`}
          >
            <MapPinned />
          </Button>
          <Button
            onClick={() => setSidebarActive("density")}
            className={`font-light text-xs ${sidebarActive === "density" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-muted-foreground`}
          >
            <Signal />
          </Button>
          <Button
            onClick={() => setSidebarActive("network")}
            className={`font-light text-xs ${sidebarActive === "network" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-muted-foreground`}
          >
            <LineSquiggle />
          </Button>
          <Button
            onClick={() => setSidebarActive("accessibility")}
            className={`font-light text-xs ${sidebarActive === "accessibility" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-muted-foreground`}
          >
            <Hotel />
          </Button>
        </div>
        {/* part 3 */}
        <div>
          <Button
            onClick={() => setSidebarActive("modelling")}
            className={`font-light text-xs ${sidebarActive === "modelling" ? "text-card-foreground" : "text-muted-foreground"} bg-background hover:bg-muted-foreground`}
          >
            <Calculator />
          </Button>
        </div>
      </div>

      <div className="flex flex-col">
        <Button
          className="bg-background hover:bg-muted-foreground text-card-foreground"
          onClick={() => {
            localStorage.setItem("theme", isDarkMode ? "dark" : "light");
            setIsDarkMode((prev) => !prev);
          }}
        >
          {isDarkMode ? <Moon /> : <Sun />}
        </Button>
      </div>
    </div>
  );
};

export default SidebarTab;
