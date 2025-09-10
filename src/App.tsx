import "./index.css";
import "./important.css";

import Map from "./feature/map/Map";
import Sidebar from "./feature/sidebar/Sidebar";
import Navbar from "./feature/navbar/Navbar";
import ThemeProvider from "./ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <div className="flex flex-col h-screen w-screen overflow-hidden">
        <Navbar />
        <div className="flex">
          {/* Sidebar */}
          <div className="w-[350px]">
            <Sidebar />
          </div>

          {/* Main area */}
          <div className="flex flex-1">
            {/* Mock map */}
            <div className="flex-1 p-3">
              <Map />
            </div>

            {/* Right panel */}
            <div className="w-[300px] border-l border-stone-800">
              mock third component
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
