/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

/**
 * Components
 */
import { Button } from "@/components/ui/button";

/**
 * Constants
 */
import { socialLinks } from "@/components/constants/index";

export const Profile = () => {
  return (
    <aside
      className="max-w-3xl border m-6 border-border
    bg-card text-card-foreground p-6 rounded-lg
    lg:sticky lg:left-0 lg:top-6 lg:w-96"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-x-10">
          <h1 className="text-3xl font-bold">David</h1>
          <p className="text-sm">Dev/Frontend</p>
        </div>
        <img
          src="/foto-perfil.jpg"
          alt="David Alves"
          className="lg:w-96 rounded-2xl object-cover"
        />

        <div className="mt-6">
          <p className="text-sm text-muted-foreground">Especialista:</p>
          <p className="text-lg capitalize">
            Analista de Desenvolvimento Frontend
          </p>
        </div>

        <div
          className="flex gap-3 pt-2
        text-muted-foreground"
        >
          {socialLinks.map((social, i) => {
            const Icon = social.icon;

            return (
              <a
                key={i}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary border-2
               border-border p-2 rounded-full
                hover:border-primary transition duration-200"
              >
                <Icon className="size-6" />
              </a>
            );
          })}
        </div>

        <Button asChild className="mt-2 cursor-pointer" size="lg">
          <a href="#contact">Entrar em Contato</a>
        </Button>
      </div>
    </aside>
  );
};
