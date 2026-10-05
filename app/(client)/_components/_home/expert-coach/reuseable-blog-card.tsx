"use";
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface BlogPost {
  title: string;
  description: string;
  author: string;
  category: string;
  blog_documents: Array<{ file_path: string }>;
  readingTime: string;
  createdAt: string;
  id: string;
  user: { name: string; avatar: string };
}

const ReuseableBlogCard = ({
  title,
  description,
  author,
  category,
  blog_documents,
  readingTime,
  createdAt,
  id,
  user,
}: BlogPost) => {
  const router = useRouter();
  const imageUrl: string | undefined = process.env.NEXT_PUBLIC_API_URL_IMAGE;

  const createdDate = new Date(createdAt);

  const handleRoute = () => {
    router.push(`/blogs/${id}`);
  };

  // console.log(title, description, author, category, blog_documents, readingTime, createdAt, id, user , "ddhfdesrcruptiuon")/
  // console.log(blog_documents, "blgod docynebtsssssssssssss");
  return (
    <div
      className="bg-white inter rounded-lg shadow-md  hover:shadow-xl transition-shadow duration-300 cursor-pointer  h-full flex flex-col"
      onClick={handleRoute}
    >
      <div className=" h-[260px]">
        <Image
          src={`${imageUrl}/storage/documents/${blog_documents[0]?.file_path}`}
          alt={title || "image"}
          width={100}
          height={100}
          style={{
            objectFit: "cover", // Use CSS style for objectFit
          }}
          className="w-full h-full "
        />
      </div>
      <div className="flex flex-col flex-1  px-4 py-4 pb-5">
        <div className="flex items-center text-gray-500 text-sm mb-[10px] gap-2">
          {/* <Clock size={16} className="mr-2" /> */}
          <span className="text-[#06000F] inter text-[12px] px-4 py-[5px] border border-[#004D49] bg-[#E6EDED] rounded-[100px] font-medium leading-[132%]">
            {readingTime} read{" "}
          </span>
          <span className="text-[#EB3D4D] inter text-[12px] rounded-[100px] px-4 py-[5px] bg-[rgba(235,61,77,0.1)] font-medium border border-[#EB3D4D] leading-[132%]">
            {createdDate.toDateString()}
          </span>
        </div>
        <div>
          <h5 className="text-2xl font-semibold text-[#06000F] leading-[160%] mb-2 ">
            {title}
          </h5>
          <p className="text-[#58545E] text-base font-normal leading-[180%] mb-5">
            {description}
          </p>
        </div>
        <div className="flex items-end mt-auto h-full ">
          <Image
            src={`${imageUrl}/storage/avatar/${user?.avatar}`}
            alt={author || "img"}
            width={100}
            height={100}
            className="rounded-full mr-3 w-[55px] h-[55px] object-cover"
          />
          <div>
            <p className="font-medium text-[#242A33] md:text-lg text-base leading-[180%] ">
              {user?.name}
            </p>
            <p className="text-[#58545E]  text-sm leading-[160%] ">
              {category}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReuseableBlogCard;
