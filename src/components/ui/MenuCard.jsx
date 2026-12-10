export function MenuCard({ item }) {
  return (
    <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-start mb-2 gap-4">
        <h3 className="text-lg md:text-xl font-serif font-bold text-tasca-black leading-tight">{item.name}</h3>
        <span className="text-tasca-warm font-bold whitespace-nowrap text-sm md:text-base">
          {item.price > 0 ? `${item.price} MZN` : "Sob Consulta"}
        </span>
      </div>
      {item.desc && (
        <p className="text-gray-600 text-xs md:text-sm leading-relaxed">{item.desc}</p>
      )}
    </div>
  );
}