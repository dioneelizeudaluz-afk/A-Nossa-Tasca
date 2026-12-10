import { SectionTitle } from "../components/ui/SectionTitle";

export function About() {
  return (
    <main className="pt-32 pb-24 min-h-screen bg-tasca-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Sobre a Nossa Tasca" 
          subtitle="Conheca a nossa paixao pela gastronomia portuguesa" 
        />
        
        <div className="prose prose-lg prose-tasca mx-auto text-gray-700">
          <p className="text-xl leading-relaxed mb-8 font-light text-center italic text-tasca-darkbeige">
            "A cozinha e o coracao da nossa casa, e a mesa e onde partilhamos a vida."
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center my-16">
            <img 
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80" 
              alt="Equipa A Nossa Tasca" 
              className="rounded-lg shadow-xl"
            />
            <div>
              <h3 className="text-2xl font-serif font-bold text-tasca-black mb-4">Tradicao e Qualidade</h3>
              <p className="mb-4">
                Fundada com o intuito de trazer o autentico sabor de Portugal para Mocambique, a A Nossa Tasca e mais do que um restaurante, e um ponto de encontro para familias e amigos.
              </p>
              <p>
                Os nossos chefs dedicam-se diariamente a selecionar os melhores ingredientes, garantindo que cada prato servido mantem a integridade e o sabor das receitas originais.
              </p>
            </div>
          </div>

          <h3 className="text-2xl font-serif font-bold text-tasca-black mb-4">O Nosso Compromisso</h3>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-tasca-warm rounded-full"></span>
              Ingredientes frescos e de alta qualidade.
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-tasca-warm rounded-full"></span>
              Receitas tradicionais preservadas com rigor.
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-tasca-warm rounded-full"></span>
              Atendimento acolhedor e profissional.
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}