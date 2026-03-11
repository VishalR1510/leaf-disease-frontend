import { Leaf, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[image:var(--gradient-navbar)] shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-2 sm:px-6 sm:py-3">
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 sm:h-7 sm:w-7 text-primary-foreground" />
          <span className="text-lg font-bold tracking-tight text-primary-foreground sm:text-xl">
            LeafGuard AI
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="sm" className="rounded-full text-xs text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground sm:size-auto sm:text-sm">
            Home
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full text-xs text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground sm:size-auto sm:text-sm">
            About
          </Button>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Button variant="ghost" size="sm" className="rounded-full text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground sm:size-auto">
              <Github className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
