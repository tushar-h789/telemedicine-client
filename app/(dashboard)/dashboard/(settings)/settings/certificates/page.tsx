
import { MdCloudUpload } from "react-icons/md";
import Image from "next/image";

export default function Certificate() {
  const certificates = [
    { id: 1, src: "/image3.png", title: "Medical Certificate", hospital: "Dhaka Medical College Hospital" },
    { id: 2, src: "/image4.png", title: "Medical Certificate", hospital: "Dhaka Medical College Hospital" },
  ];

  return (
    <div>
      <div className="flex-1 lg:p-8 md:p-4 p-2">
        {/* Header */}
        <div className="flex justify-between items-center lg:mb-6 md:mb-4 mb-2">
          <h2 className="lg:text-[24px] md:text-xl text-lg leading-[150%] dmSerif ">Certificates</h2>
          {/* <div className="flex gap-4">
            <button className="px-5 py-2 border border-gray-400 text-gray-700 rounded-md hover:bg-gray-200 transition">
              Cancel
            </button>
            <button className="px-5 py-2 bg-[#004D49] text-white rounded-md hover:bg-green-700 transition">
              Save
            </button>
          </div> */}
        </div>

        {/* Certificates Section */}
        <p className="text-[14px] font-medium  leading-[160%] text-[#A4A4A4]">Update your business persona</p>
        <h3 className="lg:mt-6 md:m5-4 mt-2 lg:text-[24px] md:text-xl text-lg leading-[150%]">Upload Certificates</h3>

        <div className="mt-4 flex gap-4">
          {/* Upload Box */}
          <label className="border-2 border-dashed border-gray-400 rounded-lg w-[33%]  flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition">
            <MdCloudUpload className="text-gray-500 text-3xl" />
            <p className="text-sm text-gray-500 text-center">Drag & drop files</p>
            <span className="mt-2 bg-[#004D49] text-white px-4 py-1 rounded-md text-sm">
              Browse Files
            </span>
            <input type="file" multiple className="hidden" />
          </label>

          {/* Uploaded Certificates */}
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="relative w-[33%]  rounded-lg shadow-md overflow-hidden border py-3 px-4 bg-[#F9FAFB]"
            >
              <Image
                src={cert.src}
                alt={cert.title}
                width={160}
                height={160}
                className="object-cover w-full h-full"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-80 p-2 text-center">
                <p className="text-sm font-semibold">{cert.title}</p>
                <p className="text-xs text-gray-500">{cert.hospital}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
