// page.tsx
import ProfileComponent from '@/app/(dashboard)/dashboard/(admin)/admin-coach-profile/_profile-component/ProfilePage';
import coachImg from "@/public/dashboard/Ellipse 497.png"
// Sample data structure
const coachData = {
  name: "Dr. Jerome Bell",
  title: "Medicine Specialist",
  location: "Bangladesh",
  hours: "8 am to 9 pm",
  isTopRated: true,
  about:
    "I'm Jerome Bell, a certified wellness coach with 8 Years of experience helping individuals like you lead healthier, more balanced lives. My approach combines proven techniques in mindfulness, nutrition, fitness, and stress management to create personalized solutions that work for your unique lifestyle.",
  profileImage: coachImg, // Update with your actual image path
  personalInfo: {
    phone: "013458765",
    email: "jerome@gmail.com",
    age: 30,
  },
  skills: [
    { id: 1, name: "Medical Terminology" },
    { id: 2, name: "Infection Control" },
    { id: 3, name: "Critical Thinking" },
    { id: 4, name: "Clinical Diagnosis" },
    { id: 5, name: "Surgical Skills" },
    { id: 6, name: "Patient Counseling" },
    { id: 7, name: "Clinical Diagnosis" },
  ],
  certifications: [
    {
      id: 1,
      title: "Basic Life Support (BLS) Certification",
      institution: "Dhaka Medical college",
      year: "2023",
    },
    {
      id: 2,
      title: "Registered Medical Assistant (RMA)",
      institution: "Dhaka Medical college",
      year: "2023",
    },
  ],
  education: [
    {
      id:1,
      institution: "Dhaka Medical College",
      degree: "MBBS,FCPS",
    },
    {
      id:2,
      institution: "Dhaka Medical College",
      degree: "MBBS,FCPS",
    },
  ],
};


export default function Home() {
  return (
    <main className=" bg-white ">
      {/* For a single coach profile */}
      <ProfileComponent coach={coachData} />
      
    </main>
  );
}
