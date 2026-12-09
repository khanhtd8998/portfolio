import React from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const skills = [
  { name: "React", slug: "react", isCdn: true },
  { name: "HTML", slug: "./img_techstack/html.png", isCdn: false },
  { name: "CSS", slug: "./img_techstack/css.png", isCdn: false },
  { name: "JavaScript", slug: "./img_techstack/js.png", isCdn: false },
  { name: "Node.js", slug: "nodedotjs", isCdn: true },
  { name: "TypeScript", slug: "typescript", isCdn: true },
  { name: "Next.js", slug: "nextdotjs", isCdn: true },
  { name: "ShadcnUI", slug: "shadcnui", isCdn: true },
  { name: "MongoDB", slug: "mongodb", isCdn: true },
  { name: "Vercel", slug: "vercel", isCdn: true },
  { name: "Git", slug: "git", isCdn: true },
  { name: "Github", slug: "github", isCdn: true },
  { name: "Gitlab", slug: "gitlab", isCdn: true },
  { name: "Docker", slug: "docker", isCdn: true },
  { name: "Postman", slug: "postman", isCdn: true },
  { name: "MobX", slug: "mobx", isCdn: true },
  { name: "TailwindCSS", slug: "tailwindcss", isCdn: true },
  { name: "Mui", slug: "mui", isCdn: true },
  { name: "Ant Design", slug: "antdesign", isCdn: true },

  { name: "Vite", slug: "./img_techstack/vite.png", isCdn: false },
  { name: "VS Code", slug: "./img_techstack/vsc.png", isCdn: false },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Skills = () => {
  const { t } = useTranslation();

  return (
    <section className="min-h-[70vh] max-w-7xl mx-auto flex flex-col items-center justify-center gap-10 py-16">
      {/* Header */}
      <motion.div
        className="text-center mb-6"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-title-gradient">
          {t("skills.title")}
        </h2>

        <p className="text-gray-600 dark:text-gray-200 mt-3 text-md">
          {t("skills.description")}
        </p>
      </motion.div>

      {/* Skills grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-5 w-full"
      >
        {skills.map(({ name, slug, isCdn }) => (
          <motion.div
            key={name}
            variants={itemVariants}
            className="w-[84px] h-[84px] md:w-[96px] md:h-[96px] lg:w-[120px] lg:h-[120px] xl:w-[144px] xl:h-[144px] mx-auto"
          >
            <div
              className="group relative w-full h-full rounded-2xl 
              bg-white/95 border border-gray-200/80 dark:border-gray-700/60 
              shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center 
              transition-[transform,box-shadow,border-color] duration-300 ease-out will-change-transform
              hover:-translate-y-1.5 hover:scale-[1.04] hover:border-indigo-400/80
              hover:shadow-[0_10px_28px_rgba(99,102,241,0.28)]"
            >
              {/* icon */}
              <img
                src={
                  isCdn ? `https://cdn.simpleicons.org/${slug}/${slug}` : slug
                }
                alt={name}
                loading="lazy"
                decoding="async"
                className="relative z-10 w-[45%] h-[45%] object-contain mb-2 
                transition-transform duration-300 ease-out group-hover:scale-110"
              />

              {/* text */}
              <span className="text-sm font-medium text-neutral-700 dark:text-black/90 group-hover:text-indigo-600 transition-colors duration-200 relative z-10">
                {name}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;
