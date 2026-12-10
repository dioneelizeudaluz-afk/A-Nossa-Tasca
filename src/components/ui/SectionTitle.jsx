export function SectionTitle({ title, subtitle, align = "center", light = false }) {
  return (
    <div className={`mb-10 md:mb-12 ${align === "center" ? "text-center" : "text-left"}`}>
      <h2 className={`text-2xl md:text-4xl font-serif font-bold ${light ? "text-white" : "text-tasca-black"} mb-3 md:mb-4`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-sm md:text-lg max-w-2xl ${align === "center" ? "mx-auto" : ""} ${light ? "text-tasca-beige/70" : "text-gray-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}