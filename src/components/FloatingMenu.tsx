/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { useState } from "react";

/**
 * Custom modules
 */
import { cn } from '@/lib/utils';

/**
 * Constants
 */
import { navLinks } from "@/components/constants/index";

/**
 * Components
 */
import { ThemeToggle } from "@/components/ThemeToggle";

export const FloatingMenu = () => {
    const [active, setActive] = useState('#hero');

    return (
    <div className="fixed right-7 top-1/2 -translate-y-1/2
    bg-card border border-border pt-4 pb-2 rounded-full
    z-10 hidden lg:block">
        {navLinks.map((link) => {
            const Icon = link.icon;

            return (
                <a
                key={link.label}
                href={link.link}
                onClick={() => setActive(link.link)}
                className={cn('text-muted-foreground flex items-center gap-2 hover:text-primary transition-colors duration-200 mb-6 px-4',
                    active === link.link && 'text-primary',
                )}
                >
                    <Icon className='size-5' />
                </a>
            );
        })}

        <ThemeToggle className="mx-auto flex text-muted-foreground hover:text-primary hover:bg-transparent" />
    </div>
    );
};