import { motion } from "framer-motion";
import { slide, scale } from "../animation";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Links = ({ data, isActive, setSelectedIndicator }) => {
  const { title, href, index } = data;
  const params = usePathname();

  return (
    <motion.div
      className="relative flex items-center z-[1000]"
      onMouseEnter={() => {
        setSelectedIndicator(href);
      }}
      custom={index}
      variants={slide}
      initial="initial"
      animate="enter"
      exit="exit"
    >
      <motion.div
        variants={scale}
        animate={isActive ? "open" : "closed"}
        className={`w-[10px] h-[10px] bg-primary rounded-full ${
          params === href ? ` bg-secondary` : ``
        } absolute left-[-30px] z-[1000]`}
      ></motion.div>
      <Link
        prefetch={true}
        href={href}
        className={`text-primary uppercase ${
          params === href ? `font-bold text-secondary cursor-default ` : `font-bold no-underline `
        } `}
      >
        {title}
      </Link>
    </motion.div>
  );
};

export default Links;
