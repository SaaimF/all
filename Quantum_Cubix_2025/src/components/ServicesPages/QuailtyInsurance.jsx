import Image from "next/image";

const QualityInsuranceData = [
  {
    heading: "Ensuring Quality Across Every Platform",
  },
  {
    heading: "Performance Optimization",
    paragraph:
      "Speed matters! We load test your software to find the slowdowns before your users do. So your app remains zippy, even when it achieves popularity, and users remain happy and engaged.",
    icon: "/images/stars.png",
  },
  {
    heading: "Security Assurance",
    paragraph:
      "Keeping user data and information secure is a high priority. We work like a team of cyber body guards. We scan for weaknesses and plug them up to keep your user data from leaks and breaches every time a user interacts with your website.",
    icon: "/images/upArrow.png",
  },
  {
    heading: "Functional Testing",
    paragraph:
      "We tap, swipe and probe every single button and feature to ensure it works just like you wanted. Our methodology helps to catch bugs early in the cycle and enables you to ship a product that simply works straight out of the box.",
    icon: "/images/flagMan.png",
  },
];



const QualityInsurance = () => {
  return (
    <section className="bg-secondary py-36 px-6 text-white">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold max-w-4xl mb-12 leading-snug font-tunnels">
          {QualityInsuranceData[0].heading}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {QualityInsuranceData.slice(1).map((item, index) => (
            <div
              key={index}
              className="bg-white text-black rounded-lg shadow-md p-6 border-t-4 border-secondary hover:shadow-lg transition"
            >
              <div className="flex justify-start items-start mb-4">
                <Image src={item.icon} alt="Icon" width={32} height={32} />
              </div>
              <h3 className="text-[26px] lg:text-[32px] font-semibold mb-3 font-tunnels text-left">
                {item.heading}
              </h3>
              <p className="text-sm lg:text-lg leading-relaxed text-justify">{item.paragraph}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QualityInsurance;
