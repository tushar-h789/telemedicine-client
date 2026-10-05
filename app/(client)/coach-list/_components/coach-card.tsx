import React from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
// import defaultAvatar from "@/public/img/default-avatar.png";

interface CoachCardProps {
  coach: {
    id?: string;
    name?: string;
    avatar?: string;
    education?: string;
    min_price?: number | null;
    max_price?: number | null;
    availability?: string | null;
    categories?: string[];
  }
}

export const CoachCard: React.FC<CoachCardProps> = ({ coach }) => {
  const router = useRouter();

  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  

  const handleCardClick = () => {
    router.push(`/profile-details/${coach.id}`);
  };



  return (
    <div
      className="overflow-hidden h-full transition-all duration-200 hover:shadow-md group relative cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative w-full aspect-[4/3]">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-[1]"></div>
        <Image
          src={`${imageUrl}/public/storage/avatar/${coach.avatar}`}
          alt={coach.name || "Coach Profile"}
          width={100}
          height={100}
          className="w-full h-[300px] object-cover rounded-t-lg"
          unoptimized
        />
        {coach.availability && (
          <div className="absolute top-4 left-4">
            <Badge
              variant="secondary"
              className="bg-white text-[#58545E] font-medium text-sm px-3 py-1 rounded-full"
            >
              {coach.availability}
            </Badge>
          </div>
        )}
      </div>
      <div className="p-4 absolute bottom-0 left-0 w-full z-10">
        <div className="space-y-2 text-white inter">
          <div className="text-sm font-normal inter leading-[22px]">
            Price ${coach.min_price || 0} - ${coach.max_price || 0}
          </div>
          <h3 className="font-medium inter text-2xl">{coach.name}</h3>
          <div className="flex flex-wrap gap-2">
            {coach.categories?.slice(0, 2).map((category, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-white/20 text-white text-xs px-2 py-1 rounded-full"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
