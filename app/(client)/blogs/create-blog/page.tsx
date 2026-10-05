"use client";

import React, { useEffect } from "react";
import { useRef, useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { Upload } from "lucide-react";
import authApi from "@/src/redux/features/auth/authApi";
import { useRouter } from "next/navigation";
import { toast, Toaster } from "sonner";
import blogApi from "@/src/redux/features/blogs/blogApi";
import type { Editor as TinyMCEEditor } from "tinymce"; // Editor instance type
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const CreateBlogsPage = () => {
  const editorRef = useRef<TinyMCEEditor | null>(null);
  const [blog, setBlog] = useState("");
  const [descriptions, setDescriptions] = useState("");
  const [reading, setReading] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);
  const router = useRouter();
  const { data } = authApi.useMeQuery(undefined);
  const userData = data?.["data"];
  const [category, setCategory] = useState<string>("Mindfulness"); // Default value


  const categories = [
    { value: "Mindfulness", label: "Mindfulness" },
    { value: "Meditation", label: "Meditation" },
    { value: "Yoga", label: "Yoga" },
    { value: "Health", label: "Health" },
    // Add more categories as needed
  ];

  const [blogCreate,{data:blogsData}] = blogApi.useBlogCreateMutation();
  console.log(blogsData,"blog dataaaaaaaaaa")
  useEffect(() => {
    if (userData?.type === "user") {
      router.push("/");
    }
  }, [userData, router]);

  const formSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    // const title = formData.get('blog') as string;
    // const category = formData.get('category') as string;
    // const readingTime = formData.get('reading') as string;
    let content = editorRef.current?.getContent();
    // Remove empty paragraphs
    content = content.replace(/<p>\s*(&nbsp;)?\s*<\/p>/gi, "");

    try {
      formData.append("title", blog);
      formData.append("description", descriptions);
      formData.append("content", content);
      formData.append("readingTime", reading);
      formData.append("documents", thumbnailFile);
      formData.append("category", category);

      const response = await blogCreate(formData).unwrap();
      console.log(response,"Res-------------");

      if (response) {
        toast.success("A New Blog Created");
      } else {
        toast.error("Something Is Wrong");
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong");
    } finally {
      setBlog("");
      setReading("");
      setCategory("");
      setThumbnail("");
      setDescriptions("");
      router.push("/blogs/all-blogs");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setThumbnailFile(file);
      setThumbnail(URL.createObjectURL(file)); // Preview image
    }
  };

  return (
    <div className="max-w-[1044px] mx-auto p-5 2xl:px-0">
      <div className="p-5 border border-[#E9E9EA] rounded-[16px]">
        <h3 className="text-[#004D49] md:text-[32px] text-2xl leading-[130%] dmSerif mb-7">
          Fill up This Information
        </h3>

        <div>
          <form onSubmit={formSubmit}>
            <div>
              <label
                htmlFor="title"
                className="text-lg leading-[180%] font-medium"
              >
                Blog Title:
              </label>
              <input
                type="text"
                name="blog"
                className="w-full border border-[#E9E9EA] rounded-[8px] p-3 mt-2 bg-[#E6EDED] outline-none"
                value={blog}
                onChange={(e) => setBlog(e.target.value)}
                placeholder="Enter your service name"
              />
            </div>
            <div className="mt-4 mb-3">
              <label
                htmlFor="descriptions"
                className="text-lg leading-[180%] font-medium"
              >
                Description:
              </label>
              <input
                type="text"
                name="descriptions"
                className="w-full border border-[#E9E9EA] rounded-[8px] p-3 mt-2 bg-[#E6EDED] outline-none"
                value={descriptions}
                onChange={(e) => setDescriptions(e.target.value)}
                placeholder="Description about your service"
              />
            </div>
            {/* //here was a issue if i set name = "description then a error has come, that means two description is want to set like a array into the description field.the main reason is for that description name and description state both wants to append into description. these was the conflict" */}

            <div className="mt-6">
              <TinymceEditor editorRef={editorRef} />
            </div>

            <div className="mt-6">
              <label className="text-lg leading-[180%] font-medium block mb-2">
                Thumbnail:
              </label>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#E9E9EA] rounded-[8px] p-6 bg-[#E6EDED] cursor-pointer hover:border-[#004D49] transition-colors">
                <span className="flex gap-3 items-center">
                  {" "}
                  <Upload size={16} /> Upload new{" "}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              {thumbnail && (
                <div className="mt-4">
                  <p className="mb-2 text-sm font-medium">Preview:</p>
                  <img
                    src={thumbnail}
                    alt="Thumbnail preview"
                    className="h-40 object-cover rounded-md"
                  />
                </div>
              )}
            </div>

            <div className="mt-8">
              <label
                htmlFor="category"
                className="md:text-[32px] text-2xl text-[#004D49] dmSerif leading-[180%] font-medium"
              >
                Category:
              </label>

              {/* ShadCN UI Select Component */}
              <Select value={category} onValueChange={setCategory} >
                <SelectTrigger className="w-full border border-[#E9E9EA]  rounded-[8px] max-h-full py-6 text-base mt-2 bg-[#E6EDED] cursor-pointer  outline-none  focus-visible:ring-0">
                  <SelectValue placeholder="Select a category" className="" />
                </SelectTrigger>
                <SelectContent className="bg-[#aee9e1]  border-0 cursor-pointer ">
                  {categories.map((option) => (
                    <SelectItem key={option.value} value={option.value} className="hover:bg-[#004d49] bg-[#E6EDED] text-smpy-1 text-[#277570] hover:text-white">
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="mt-8">
              <label
                htmlFor="reading"
                className="md:text-[32px] text-2xl text-[#004D49] dmSerif leading-[180%] font-medium"
              >
                Estimated Reading Time:
              </label>
              <input
                type="text"
                name="reading"
                className="w-full border border-[#E9E9EA] rounded-[8px] p-3 mt-2 bg-[#E6EDED] outline-none"
                value={reading}
                onChange={(e) => setReading(e.target.value)}
                placeholder="4 min read"
              />
            </div>

            <div className="flex mt-6 justify-end md:gap-[14px] gap-2">
              <button
                type="button"
                className="md:px-[24px] md:text-base text-sm px-2 cursor-pointer md:py-3 py-1  md:w-[148px] md:h-[50px] h-[32px] border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[10px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="md:px-[24px] md:text-base text-sm px-4 cursor-pointer md:py-3 py-1 md:w-[148px] md:h-[50px] h-[32px] border border-[#004D49] hover:bg-[#004D49] hover:text-white text-[#004D49] rounded-[10px] font-medium"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
      <Toaster richColors position="top-right" />
    </div>
  );
};

export default CreateBlogsPage;

type EditorProps = {
  editorRef: React.MutableRefObject<TinyMCEEditor | null>;
};

const TinymceEditor = ({ editorRef }: EditorProps) => {
  // const editorRef = useRef(null);
  // const log = () => {
  //     if (editorRef.current) {
  //         console.log(editorRef.current.getContent());
  //     }
  // };

  const initailValue = `<div>
    <h4>Start With Deep Breathing</h4>
    <p>Before touching your phone, sit up and breathe in deeply for 4 seconds, hold for 4, and breathe out for 6. Repeat 5 times.</p>
    <h4>Journal for Gratitude</h4>
    <p>Write down three things you're grateful for. It could be your health, a person, or something simple like fresh air.</p>
</div>`;

  return (
    <>
      <div className="text-lg leading-[180%] font-medium">Subtitles:</div>
      <Editor
        apiKey="bm9zly0g5kg036afosahs2de8uwouf322z1e4lfbt9ogx3sv"
        onInit={(_evt, editor) => (editorRef.current = editor)}
        initialValue={initailValue}
        init={{
          height: 300,
          menubar: false,
          plugins: [
            "advlist",
            "autolink",
            "lists",
            "link",
            "image",
            "charmap",
            "preview",
            "anchor",
            "searchreplace",
            "visualblocks",
            "code",
            "fullscreen",
            "insertdatetime",
            "media",
            "table",
            "code",
            "help",
            "wordcount",
          ],
          toolbar:
            "undo redo | blocks | " +
            "bold italic forecolor | alignleft aligncenter " +
            "alignright alignjustify | bullist numlist outdent indent | " +
            "removeformat | help",
          content_style: `
            body { font-family: Inter, sans-serif; }
            h1, h2, h3, h4, h5 { font-weight: 500; color: #222831; line-height: 100%; margin-top: 16px; }
            h1 { font-size: 36px; }
            h2 { font-size: 32px; }
            h3 { font-size: 28px; }
            h4 { font-size: 24px; }
            h5 { font-size: 20px; }
            p { color: #4E535A; font-size: 16px; }
        `,
          setup: function (editor) {
            editor.on("init", function () {
              // Force remove inline classes from initial content
              const content = editor.getContent();
              const tempDiv = document.createElement("div");
              tempDiv.innerHTML = content;

              // Remove classes from elements
              tempDiv
                .querySelectorAll("h1, h2, h3, h4, h5, p")
                .forEach((el) => {
                  el.removeAttribute("class");
                });

              // Set the cleaned content back
              editor.setContent(tempDiv.innerHTML);
            });
          },
        }}
      />
    </>
  );
};
