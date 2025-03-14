import { ServiceCardProps } from "@/app/interface/serviceCardProps";


export default function ServiceCard({
  icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm text-center">
      <div className="w-20 h-20 bg-[#E6EFEE] rounded-full flex items-center p-6 justify-center mb-4 mx-auto">
        {icon}
      </div>
      <h3 className="text-[#1A1816] text-2xl font-semibold leading-[160%] mb-2 inter ">
        {title}
      </h3>
      <p className="text-[#58545E] text-base leading-[180%] font-normal inter">
        {description}
      </p>
    </div>
  );
}
