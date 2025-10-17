import Link from "next/link";
import { motion } from "framer-motion";

const services = [
  { title: "Web Development", href: "/services/web" },
  { title: "App Development", href: "/services/app" },
  { title: "UI/UX Design", href: "/services/uiux" },
  { title: "SEO & Marketing", href: "/services/seo" },
];

const ServicesPopover = ({ onClose }) => {
  return (
    <div className="flex flex-col gap-2 bg-card p-4 rounded-xl absolute top-1/2 left-1/2">
      {services.map((item, index) => (
        <div
          className="text-white font-medium cursor-pointer transition"
        >
          <Link href={item.href} onClick={onClose}>
            {item.title}
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ServicesPopover;
