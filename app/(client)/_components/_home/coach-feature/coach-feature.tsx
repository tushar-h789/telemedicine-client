import React from 'react';
import { Users, Calendar, Settings, Shield, FileText, Users2 } from 'lucide-react';

interface Feature {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const CoachFeaturesComponent: React.FC = () => {
  const features: Feature[] = [
    {
      id: 1,
      icon: <Users className="md:w-12 md:h-12 w-10 h-10 text-[#004d49]" />,
      title: "Get More Clients",
      description: "We connect you with people actively searching for coaching support, so you can focus on helping not marketing."
    },
    {
      id: 2,
      icon: <Calendar className="md:w-12 md:h-12 w-10 h-10 text-[#004d49]" />,
      title: "Flexible Scheduling",
      description: "Set your own availability and take sessions when it works for you—full-time or part-time, it's your call."
    },
    {
      id: 3,
      icon: <Settings className="md:w-12 md:h-12 w-10 h-10 text-[#004d49]" />,
      title: "Easy Session Management",
      description: "Use our built-in calendar, reminders, and session notes to stay organized and deliver your best work every time."
    },
    {
      id: 4,
      icon: <Shield className="md:w-12 md:h-12 w-10 h-10 text-[#004d49]" />,
      title: "Secure Payments",
      description: "Get paid quickly and reliably. We handle the billing so you can focus on coaching, not admin."
    },
    {
      id: 5,
      icon: <FileText className="md:w-12 md:h-12 w-10 h-10 text-[#004d49]" />,
      title: "Build Your Brand",
      description: "Create a professional profile, gather reviews, and grow your online presence as a trusted expert in your field."
    },
    {
      id: 6,
      icon: <Users2 className="md:w-12 md:h-12 w-10 h-10 text-[#004d49]" />,
      title: "Support You Can Rely On",
      description: "Whether you're just starting or a seasoned coach, our platform tools and team are here to help you succeed."
    }
  ];

  return (
    <div className="bg-gray-50 lg:py-[120px] md:py-[100px] py-[60px] px-5 2xl:px-0">
      <div className="max-w-[1200px] mx-auto">
        {/* Header Section */}
        <div className="text-center lg:mb-12 md:mb-10 mb-8">
          <h2 className="lg:text-[48px] md:text-[32px] text-[28px] dmSerif leading-[120%] text-[#004d49] mb-2">
            Why Join Us as a Coach
          </h2>
          <p className="text-[#111] md:text-lg max-w-[580px] mx-auto text-center leading-relaxed">
            Help others transform their lives while growing your coaching business with the tools and support you need.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-white rounded-lg lg:p-6 md:p-5 p-4 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Icon */}
              <div className="md:mb-6 mb-4">
                <div className="md:w-[90px] md:h-[90px] h-[60px] w-[60px]  bg-gray-100 rounded-full flex items-center justify-center">
                  {feature.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="lg:text-2xl md:text-xl text-lg font-semibold leading-[160%] text-[#00201F] mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-[#58545E] leading-[180%] md:text-lg text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoachFeaturesComponent;