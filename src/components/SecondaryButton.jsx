export default function SecondaryButton({ children, href = "#", className = "", ...props }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center px-8 py-3.5 bg-transparent text-white font-['Inter'] text-sm tracking-wide rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
