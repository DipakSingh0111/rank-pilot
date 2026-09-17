import React from "react";
import Link from "next/link";
import { FileX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="site-pad relative flex min-h-[70vh] w-full items-center justify-center overflow-hidden bg-white py-20">
      
      {/* Background Soft Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#f0f7ff] rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
        
        {/* 404 Graphic */}
        <div className="flex items-center justify-center gap-1 md:gap-4 mb-8">
          <span className="text-[120px] md:text-[180px] font-black text-[#020b1f] leading-none tracking-tighter">
            4
          </span>
          <div className="relative flex items-center justify-center">
            {/* The "0" Circle */}
            <div className="w-[100px] h-[100px] md:w-[150px] md:h-[150px] rounded-full border-[20px] md:border-[30px] border-[#55a6ff] bg-transparent flex items-center justify-center relative z-10 shadow-[0_10px_30px_rgba(85,166,255,0.3)]">
              {/* Inner Icon */}
              <FileX className="w-8 h-8 md:w-12 md:h-12 text-[#0066ff] stroke-[2.5]" />
            </div>
            {/* Shadow under the circle */}
            <div className="absolute -bottom-4 md:-bottom-6 left-1/2 -translate-x-1/2 w-[80%] h-[20px] bg-slate-200/80 blur-md rounded-[100%] z-0" />
          </div>
          <span className="text-[120px] md:text-[180px] font-black text-[#020b1f] leading-none tracking-tighter">
            4
          </span>
        </div>

        {/* Text */}
        <h1 className="text-3xl md:text-5xl font-black text-[#020b1f] mb-4 tracking-tight">
          Oops! Page Not Found
        </h1>
        <p className="text-[15px] md:text-[17px] text-slate-500 font-medium leading-relaxed max-w-md mx-auto mb-10">
          The page you're looking for doesn't exist or may have been moved. Let's get you back on track.
        </p>

        {/* Button */}
        <Link 
          href="/" 
          className="inline-flex items-center justify-center px-8 py-4 bg-[#0066ff] text-white rounded-full font-bold text-[15px] md:text-[16px] hover:bg-[#0052cc] transition-colors shadow-[0_8px_20px_-6px_rgba(0,102,255,0.5)] hover:-translate-y-1 transform duration-300"
        >
          Go to Homepage <span className="ml-2 text-[18px]">→</span>
        </Link>
      </div>
    </div>
  );
}
