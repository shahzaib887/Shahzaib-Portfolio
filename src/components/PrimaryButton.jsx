export default function PrimaryButton({ children, href = "#", className = "", ...props }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 px-6 py-2.5 bg-white text-black font-['Inter'] text-xs tracking-wide rounded-full hover:bg-white/90 transition-all duration-300 hover:scale-105 active:scale-95 group ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
