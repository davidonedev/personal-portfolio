/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { motion } from "motion/react";

/**
 * Custom modules
 */

import { fadeUp, staggerContainer } from "@/lib/animation";


/**
 * Components 
 */

import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";

/**
 * Constants
 */
import { services } from "@/components/constants/index";

export const Services = () => {
    return (
     <motion.section
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer(0)}
        className="mt-30 scroll-mt-10"
        id="services"
    >
        <SectionHeader 
        subtitle="Experiência" 
        title="Minhas Habilidades"
        />

        <motion.div
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.3}}
            variants={staggerContainer(0.5)}
            className="grid md:grid-cols-2 gap-6 mt-10"
        >
            {services.map((service) => (
                <motion.div
                    key={service.title}
                    variants={fadeUp}
                    className="h-full"
                    >
                        <ServiceCard service={service}/>
                </motion.div>
            ))}
        </motion.div>
    </motion.section>
    );
};