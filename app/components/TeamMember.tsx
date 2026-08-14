"use client";

import { TeamMember as TeamMemberType } from "@/app/data/teamData";
import { useState } from "react";
import Image from "next/image";

interface TeamMemberProps extends TeamMemberType {
  index?: number;
}

const accentGradients = [
  'from-[#77bdda] to-[#5a9bb3]',
  'from-[#6366f1] to-[#4338ca]',
  'from-[#ca86bc] to-[#aa60a0]',
  'from-[#8b5cf6] to-[#6d28d9]',
];

export default function TeamMember({ name, role, bio, photoUrl, yearsExp, expertiseAreas, linkedinUrl, index = 0 }: TeamMemberProps) {
  const [isHovered, setIsHovered] = useState(false);
  const gradient = accentGradients[index % accentGradients.length];

  return (
    <div
      className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 glow-card-interactive border border-slate-100"
      style={{
        background: 'white',
        border: isHovered ? `1px solid transparent` : '1px solid #f1f5f9',
        backgroundImage: isHovered ? `linear-gradient(white, white), linear-gradient(135deg, #77bdda, #ca86bc)` : undefined,
        backgroundOrigin: isHovered ? 'border-box' : undefined,
        backgroundClip: isHovered ? 'padding-box, border-box' : undefined
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top gradient bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${gradient} transition-all duration-300 ${isHovered ? 'h-1.5' : ''}`} />

      {/* Photo Container */}
      <div className="relative overflow-hidden p-4 flex justify-center">
        <div className="aspect-square w-full max-w-[200px] relative overflow-hidden blob-morph shadow-lg border-2 border-white bg-slate-100">
          <Image
            src={photoUrl}
            alt={name}
            width={300}
            height={300}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        
        {/* Years badge — only shown where the figure is actually known */}
        {typeof yearsExp === 'number' && (
          <div className="absolute top-4 right-4">
            <span className={`inline-block bg-gradient-to-r ${gradient} text-white px-2.5 py-1 rounded-full text-[10px] font-bold shadow-md`}>
              {yearsExp}+ Yrs Exp
            </span>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="flex flex-col flex-1 p-5 pt-1 text-center">
        <div className="mb-2.5">
          <h3 className="text-base font-bold text-slate-900 mb-0.5 leading-tight group-hover:text-[#5ba3c4] transition-colors">{name}</h3>
          {role && (
            <p className={`text-xs font-semibold bg-gradient-to-r ${gradient} bg-clip-text text-transparent tracking-wide`}>{role}</p>
          )}
        </div>

        {bio && <p className="text-slate-500 text-xs leading-relaxed mb-4 line-clamp-3 font-light px-1">{bio}</p>}

        {/* Expertise Tags */}
        <div className="flex flex-wrap gap-1 mt-auto justify-center">
          {expertiseAreas.map((area, idx) => (
            <span key={idx}
              className={`inline-block text-[10px] px-2.5 py-0.5 rounded-full font-medium transition-all duration-300 border
                ${isHovered
                  ? `bg-gradient-to-r ${gradient} text-white border-transparent shadow-xs scale-102`
                  : 'bg-slate-50 text-slate-500 border-slate-100'
                }`}>
              {area}
            </span>
          ))}
        </div>
      </div>

      {/* LinkedIn Link */}
      <div className="px-5 pb-5 pt-2 flex items-center justify-center border-t border-slate-50/50">
        <a href={linkedinUrl} target="_blank" rel="noopener noreferrer"
          className={`flex items-center gap-1.5 text-xs font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent hover:opacity-85 transition-opacity group/link`}>
          <svg className="w-3.5 h-3.5 flex-shrink-0 text-[#77bdda] group-hover/link:scale-115 transition-transform" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
          Connect on LinkedIn
        </a>
      </div>
    </div>
  );
}

