export default function SectionHeader({ label, title, description, className = "" }) {
  return (
    <div className={`mb-16 md:mb-24 ${className}`}>
      {label && (
        <span className="font-['Inter-regular'] text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-4">
          {label}
        </span>
      )}
      <h1 className="font-['a'] text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
        {title}
      </h1>
      {description && (
        <p className="font-['Inter-regular'] text-white/40 text-sm md:text-base leading-relaxed max-w-2xl mt-6">
          {description}
        </p>
      )}
    </div>
  );
}
