import "./index.css";
import "./important.css";

import Map from "./feature/map/Map";
import Sidebar from "./feature/sidebar/Sidebar";
function App() {
  return (
    <div className="overflow-hidden">
      <Sidebar />
      <Map />
    </div>
  );
}

export default App;
