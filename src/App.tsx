import "./index.css";
import "./important.css";

import Map from "./feature/map/Map";
import Sidebar from "./feature/sidebar/Sidebar";
import Navbar from "./feature/navbar/Navbar";
import ThemeProvider from "./ThemeProvider";
// import { useMediaQuery } from "react-responsive";

function App() {
  // const isSmallScreen = useMediaQuery({
  //   query: "(max-width: 750px)",
  // });
  return (
    <ThemeProvider>
      <div className="flex flex-col h-screen w-screen overflow-hidden">
        <Navbar />
        <div className="flex">
          {/* Sidebar */}
          <div className="w-[20%] min-w-[250px]">
            <Sidebar />
          </div>
          {/* Main area */}
          <div className="flex flex-1">
            {/* Mock map */}
            <div className="flex-1 p-3 min-w-2">
              <Map />
            </div>

            {/* Right panel */}
            <div className="w-[20%] min-w-[250px] border-l border-foreground p-2 font-light">
              coming soon
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
