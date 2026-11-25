interface PageHeaderProps {
  title: string;
  description: string;
  badge?: string;
}

export default function PageHeader({ title, description, badge }: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-b from-red-50/70 to-white border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {badge && (
          <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-semibold uppercase tracking-wide mb-3">
            {badge}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
          {title}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-zinc-600 max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
