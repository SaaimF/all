import { Marquee } from "@/utils/Marquee"
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiBootstrap,
  SiNextdotjs,
  SiReact,
  SiPostman,
  SiThreedotjs,
  SiVuedotjs,
  SiTailwindcss,
  SiMongodb,
  SiPrisma,
  SiWordpress,
  SiNodedotjs,
  SiExpress,
  SiFirebase,
  SiAndroidstudio,
  SiSwift,
  SiMeta,
  SiGoogleads,
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiYoutube,
  SiFlutter,
} from "react-icons/si"

export default function IconMarquee() {
  const icons = [
    { Icon: SiHtml5, color: "#E34F26" },
    { Icon: SiCss3, color: "#1572B6" },
    { Icon: SiJavascript, color: "#F7DF1E" },
    { Icon: SiBootstrap, color: "#7952B3" },
    { Icon: SiNextdotjs, color: "black" },
    { Icon: SiReact, color: "#61DAFB" },
    { Icon: SiPostman, color: "#FF6C37" },
    { Icon: SiThreedotjs, color: "black" },
    { Icon: SiVuedotjs, color: "#42b883" },
    { Icon: SiTailwindcss, color: "#06B6D4" },
    { Icon: SiMongodb, color: "#47A248" },
    { Icon: SiPrisma, color: "#2D3748" },
    { Icon: SiWordpress, color: "#21759B" },
    { Icon: SiNodedotjs, color: "#339933" },
    { Icon: SiExpress, color: "black" },
    { Icon: SiFirebase, color: "#FFCA28" },
    { Icon: SiAndroidstudio, color: "#3DDC84" },
    { Icon: SiSwift, color: "#FA7343" },
    { Icon: SiMeta, color: "#1877F2" },
    { Icon: SiGoogleads, color: "#4285F4" },
    { Icon: SiFacebook, color: "#1877F2" },
    { Icon: SiInstagram, color: "#E1306C" },
    { Icon: SiLinkedin, color: "#0A66C2" },
    { Icon: SiYoutube, color: "#FF0000" },
    { Icon: SiFlutter, color: "#02569B" },
  ]

  return (
    <div className="md:py-10 py-5">
      <Marquee horizontal repeat={4} pauseOnHover className="h-full">
        <div className="flex items-center gap-8 sm:gap-10">
          {icons.map(({ Icon, color }, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 flex items-center justify-center"
            >
              <Icon
                color={color}
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20"
              />
            </div>
          ))}
        </div>
      </Marquee>
    </div>
  )
}
