import "./index.css";
import Map from "./feature/map/Map";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarTrigger,
} from "@/components/ui/sidebar";

function App() {
  return (
    <SidebarProvider>
      {/* Flex container for horizontal layout */}
      <div className="flex h-screen">
        {/* Sidebar on the left */}
        <Sidebar>
          <SidebarContent>
            <SidebarTrigger />
            <div className="p-2">
              <p className="text-sm">Menu item 1</p>
              <p className="text-sm">Menu item 2</p>
            </div>
          </SidebarContent>
        </Sidebar>

        {/* Map takes up all remaining space */}
        <div className="flex-1 flex-grow">
          <Map />
        </div>
      </div>
    </SidebarProvider>
  );
}

export default App;
