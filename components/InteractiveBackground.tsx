'use client';

export default function InteractiveBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#F7F8FA]"
    >
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E2E8F0 1px, transparent 1px), linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 85% 65% at 50% 0%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 65% at 50% 0%, black 25%, transparent 100%)',
        }}
      />
      <div className="absolute -top-40 right-[-10%] w-[680px] h-[520px] rounded-full bg-[#1D4ED8]/[0.05] blur-[120px]" />
      <div className="absolute top-[38%] -left-40 w-[520px] h-[420px] rounded-full bg-[#EA4C23]/[0.03] blur-[120px]" />
    </div>
  );
}
