import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="relative z-10 w-full border-t border-gray-200/80 dark:border-gray-800/80 bg-white/60 dark:bg-black/60 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-600 dark:text-gray-300">
        <p className="text-center sm:text-left">
          © {currentYear}{" "}
          <span className="font-semibold text-title-gradient">
            Tran Duy Khanh
          </span>
          . {t("footer.rights")}
        </p>

        <p className="flex items-center gap-1.5 font-medium text-gray-700 dark:text-gray-200">
          <Sparkles size={15} className="text-indigo-500" />
          <span>Have a good day, c Meet</span>
        </p>
      </div>
    </motion.footer>
  );
};

export default Footer;
