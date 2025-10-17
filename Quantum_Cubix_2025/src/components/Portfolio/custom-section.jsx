import Image from "next/image";
import Link from "next/link";

export default function CustomSection() {
  const tags = [
    "Prototype",
    "Wireframe Design",
    "UI/UX Design",
    "UI Design",
    "App Design",
    "Landing Page",
    "Frontend",
    "Backend",
    "Database",
    "Illustration",
    "Mobile App Design",
  ];

  return (
    <section className="text-center pt-20 bg-white relative overflow-hidden space-y-20 px-5 container mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold !text-gray-900 font-tunnels heading1">
        Let’s Create an{" "}
        <span className="text-secondary font-extrabold">Amazing</span>
        <br />
        <span className="font-extrabold text-secondary">Project</span>{" "}
        <span className="text-gray-900">Together!</span>
      </h1>

      <button className="mx-auto px-5 py-3 bg-secondary rounded-xl hover:bg-secondary/90 transition-colors ease-linear text-white font-tunnels tracking-widest text-2xl">
        <Link href={"/contact"}>Contact us</Link>
      </button>

      {/* Floating Tags */}
      <div className=" flex justify-center items-center">
        <Image
          width={1600}
          height={400}
          src={"/images/category.png"}
          className="w-full object-cover"
          alt=""
        />
      </div>
    </section>
  );
}
