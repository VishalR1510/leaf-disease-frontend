import { Leaf, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[image:var(--gradient-navbar)] shadow-md">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          <Leaf className="h-7 w-7 text-primary-foreground" />
          <span className="text-xl font-bold tracking-tight text-primary-foreground">
            LeafGuard AI
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" className="rounded-full text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground">
            Home
          </Button>
          <Button variant="ghost" className="rounded-full text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground">
            About
          </Button>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="icon" className="rounded-full text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <Github className="h-5 w-5" />
            </Button>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
