/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import { motion } from "motion/react";
import { useForm } from "react-hook-form";

/**
 * Custom modules
 */
import { fadeUp } from "@/lib/animation";
import { toast } from "@/hooks/use-toast";

/**
 * Components
 */
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Types
 */
type ContactFormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

export const Contact = () => {
  const form = useForm<ContactFormValues>({
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      message: "",
    },
  });

const onSubmit = async (values: ContactFormValues) => {
  try {
    const response = await fetch("https://formspree.io/f/xqezgdqg", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      throw new Error("Erro ao enviar mensagem");
    }

    form.reset();
    toast.success("Mensagem enviada com sucesso!");
  } catch {
    toast.error("Erro ao enviar. Tente novamente.");
  }
};


return (
  <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.8 }}
    variants={fadeUp}
    className="mt-12 scroll-mt-10"
    id="contact"
  >
    <SectionHeader
      subtitle="Contato"
      title={`Entre em contato`}
    />

    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full mx-auto space-y-4 mt-10"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <Input
                    placeholder="Seu nome"
                    className="border-0"
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="company"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <Input
                    placeholder="Nome da empresa"
                    className="border-0"
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <Input
                  type="email"
                    placeholder="exemplo@gmail.com"
                    className="border-0"
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <Input
                  type="tel"
                    placeholder="Seu telefone"
                    className="border-0"
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <Textarea
                  placeholder="Escreva uma mensagem ..."
                  className="h-36 border-0"
                  {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <Button 
          type="submit"
          size="lg"
          >
            Enviar Mensagem
          </Button>
      </form>
    </Form>
  </motion.section>
  );
};
