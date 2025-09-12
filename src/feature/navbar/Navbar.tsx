import { Button } from "@/components/ui/button";
import { CircleUserRound } from "lucide-react";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between py-1.5 border-b-[1px] border-foreground px-3">
      <section>NCDAP Bikeability</section>
      <section>
        {/*<Button className="hover:bg-stone-100 bg-transparent shadow-none">
          <Info className="size-5 text-black" />
        </Button>
        <Button className="hover:bg-stone-100 bg-transparent shadow-none">
          <ChartColumn className="size-5 text-black" />
        </Button>*/}
        <Button className="bg-none bg-transparent hover:bg-muted-foreground text-foreground">
          <CircleUserRound className="size-5 text-foreground" />
        </Button>
      </section>
    </div>
  );
};

export default Navbar;
