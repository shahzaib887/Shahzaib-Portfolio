export default function OutlineButton({ children, href = "#", className = "", ...props }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center px-5 py-2 border border-white/20 text-white font-['Inter'] text-[11px] tracking-wide rounded-full hover:bg-white/10 transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
