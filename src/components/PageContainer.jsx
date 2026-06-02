export default function PageContainer({ children, className = "" }) {
  return (
    <div className={`min-h-screen flex flex-col ${className}`}>
      <main className="flex-1 w-full">
        {children}
      </main>
    </div>
  );
}
