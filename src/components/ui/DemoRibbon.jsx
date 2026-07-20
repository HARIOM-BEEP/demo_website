export default function DemoRibbon() {
  return (
    <div className="fixed top-0 right-0 z-[100] overflow-hidden w-32 h-32 pointer-events-none">
      <div className="absolute top-6 -right-8 w-48 bg-terracotta text-white text-center py-1 font-bold text-xs tracking-widest uppercase transform rotate-45 shadow-lg border-y border-white/20">
        Demo Website
      </div>
    </div>
  );
}
