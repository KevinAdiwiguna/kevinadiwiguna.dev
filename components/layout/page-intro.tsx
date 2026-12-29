type PageIntroProps = {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  children?: React.ReactNode;
};

export function PageIntro({ index, label, title, description, children }: PageIntroProps) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-14 sm:px-8 md:pt-20 md:pb-20">
        <p className="eyebrow">
          <span className="eyebrow-index">{index}</span>
          <span aria-hidden="true">/</span>
          <span>{label}</span>
        </p>
        <h1 className="display mt-6 max-w-4xl text-[clamp(2.5rem,5.6vw,4.6rem)]">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
