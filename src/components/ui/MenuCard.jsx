export function MenuCard({ item }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-serif font-bold text-tasca-black">{item.name}</h3>
        <span className="text-tasca-warm font-bold whitespace-nowrap ml-4">
          {item.price > 0 ? `${item.price} MZN` : "Preco a informar"}
        </span>
      </div>
      {item.desc && (
        <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
      )}
    </div>
  );
}