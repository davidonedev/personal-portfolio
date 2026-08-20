/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

/**
 * Types
 */
import type { ServiceType } from "@/types";

export const ServiceCard = ({service} : { service : ServiceType }) => {
    return (
        <div className="flex h-full items-start justify-between rounded-2xl border border-border
        p-8 hover:bg-card transition-all duration-300 hover:border-primary
        relative">
            <div className="flex h-full flex-col justify-between">
                <div>
                    <h3 className="text-lg font-medium text-foreground mb-1">{service.title}</h3>

                    <p className="text-muted-foreground">{service.desc}</p>
                </div>

                {service.projects && (
                    <span className="text-sm lining-nums text-muted-foreground
                    font-medium uppercase tracking-wide mt-3"> {service.projects}</span>
                )}
            </div>
            <div className="shrink-0">{service.icon}</div>
        </div>
    );
};