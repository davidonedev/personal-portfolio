/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

/**
 *
 * @returns Node modules
 */
import { useState } from "react";

/**
 * Custom modules
 */
import { cn } from "@/lib/utils";

/**
 * Components
 */
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

/**
 * Assets
 */
import { MenuIcon } from "lucide-react";

/**
 * Constants
 */
import { navLinks, socialLinks } from "@/components/constants/index";

export const Sidebar = () => {
  const [active, setActive] = useState("#hero");

  return (
    <>
      <ThemeToggle
        className="m-4 fixed top-4 right-20 z-50 border-2
        hover:border-primary bg-secondary py-5 px-5
        rounded-full hover:text-primary cursor-pointer lg:hidden"
      />

      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="m-4 fixed top-4 right-4 z-50 border-2
          hover:border-primary bg-secondary py-5 px-5
          rounded-full hover:text-primary cursor-pointer"
          >
            <MenuIcon size={30} />
          </Button>
        </SheetTrigger>

        <SheetContent
          side="right"
          className="w-84 bg-card
        text-card-foreground py-6 pl-10"
        >
          <SheetTitle
            className="text-lg 
            font-semibold"
          >
            Menu
          </SheetTitle>

          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  href={link.link}
                  key={link.label}
                  onClick={() => setActive(link.link)}
                  className={cn(
                    "text-muted-foreground flex items-center gap-2 hover:text-primary transition-colors duration-200 text-base",
                    active === link.link && "text-primary"
                  )}
                >
                  <Icon className="size-4" /> {link.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-30">
            <p className="pb-2">Redes Sociais</p>
            <div className="flex gap-3 text-muted-foreground">
              {socialLinks.map((social, i) => {
                const Icon = social.icon;

                return (
                  <a
                    key={i}
                    href={social.link}
                    className="hover:text-primary
                    border-2 border-border p-2 rounded-full
                    hover:border-primary transition duration-200"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
};
