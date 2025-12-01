import React from 'react';

export default function FeatureCard({ icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group relative bg-white border border-gray-200 p-8 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer text-left w-full overflow-hidden"
      aria-label={title}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-lime-500/0 to-emerald-500/0 group-hover:from-emerald-500/5 group-hover:via-lime-500/5 group-hover:to-emerald-500/5 transition-all duration-300"></div>

      <div className="relative z-10">
        <div className="text-5xl mb-4 bg-gradient-to-r from-emerald-700 to-lime-600 group-hover:to-emerald-500 transition-all duration-300" aria-hidden>
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-emerald-700 group-hover:to-lime-600 group-hover:bg-clip-text transition-all duration-300">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-all duration-300">
          {description}
        </p>
      </div>
    </button>
  );
}
