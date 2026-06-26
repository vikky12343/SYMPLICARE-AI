interface SectionProps {
  id?: string;
  heading?: string;
  subheading?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({
  id,
  heading,
  subheading,
  children,
  className = '',
}: SectionProps) {
  const hasBgClass = className.includes('bg-');
  const isTextCenter = className.includes('text-center');
  
  return (
    <section
      id={id}
      className={`py-12 md:py-16 ${!hasBgClass ? 'bg-white dark:bg-[#090d16]' : ''} ${className} transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {heading && (
          <div className={`mb-12 md:mb-16 animate-fade-up ${isTextCenter ? 'text-center' : ''}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950 dark:text-white mb-5 leading-[1.2] tracking-tight transition-colors">
              {heading}
            </h2>
            {subheading && (
              <p className={`text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light ${isTextCenter ? 'mx-auto max-w-3xl' : 'max-w-3xl'} transition-colors`}>
                {subheading}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

