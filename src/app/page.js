import { FaGraduationCap, FaWhatsapp } from "react-icons/fa";

export default function Home() {
  return (
    <div className="relative ">
      {/* Page content */}

      {/* Floating Icon */}
      <div className="fixed bottom-4 right-4 z-50 animate-bounce text-white bg-green-600 p-3 rounded-full shadow-lg cursor-pointer hover:scale-110 transition-transform duration-300">
        <FaWhatsapp size={28} />
      </div>
    </div>
  );
}
