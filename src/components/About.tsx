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

export const About = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={staggerContainer(0)}
      className="mt-30 scroll-mt-10"
      id="about"
    >
      <SectionHeader subtitle="Sobre mim" title="" />

      <motion.p
        variants={fadeUp}
        className="mt-4 text-foreground text-[20px] md:w-210 2xl:w-250 grid-cols-2"
      >
          Opa, beleza? Muito bom ver você por aqui!
          <br />
          <br />
          Me chamo David, tenho 26 anos e sou desenvolvedor front-end.
          <br />
          <br />
          Formado em Análise e Desenvolvimento de Sistemas, iniciei minha carreira em 2024 na Bosch Brasil, 
          onde tive contato com o ambiente de uma multinacional e com processos de desenvolvimento em escala.
          <br />
          <br />

          Atualmente, meu foco está em construir interfaces limpas, responsivas e centradas na experiência do usuário. 
          Valorizo código bem estruturado, atenção aos detalhes e entregas que funcionam de verdade.
          <br />
          <br />
          Fique a vontade para explorar meus projetos e entrar em contato.
      </motion.p>

      <motion.div variants={fadeUp} transition={{ delay: 0.2 }}>
      </motion.div>
    </motion.section>
  );
};
