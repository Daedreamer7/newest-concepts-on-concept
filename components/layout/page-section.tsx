type PageSectionProps = {
  bg?: 'cream' | 'white' | 'dark' | 'red';
  className?: string;
  children: React.ReactNode;
};

const bgMap = {
  cream: 'bg-[#ffffff]',
  white: 'bg-white',
  dark: 'bg-[#1a1a1a] text-white',
  red: 'bg-[#f22f46] text-white',
};

export function PageSection({ bg = 'cream', className = '', children }: PageSectionProps) {
  return (
    <section className={`py-20 md:py-24 ${bgMap[bg]} ${className}`}>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}

export function SectionHeading({
  children,
  sub,
  center = true,
  className = '',
}: {
  children: React.ReactNode;
  sub?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''} ${className}`}>
      <h2 className="headline-font text-3xl font-black tracking-tighter md:text-5xl">
        {children}
      </h2>
      {sub && <p className="mt-4 text-lg opacity-70">{sub}</p>}
    </div>
  );
}
