import { SectionTitle } from "../ui/SectionTitle";

export function AboutSection() {
  return (
    <section className="py-20 md:py-32 bg-tasca-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          
          <div className="order-2 md:order-1">
            <SectionTitle 
              title="A Nossa Historia" 
              align="left" 
              light
            />
            <div className="space-y-6 text-tasca-beige leading-relaxed text-sm md:text-base">
              <p>
                A Nossa Tasca nasceu do desejo de partilhar a riqueza da gastronomia portuguesa com todos aqueles que nos visitam. Somos um refugio para os amantes da boa comida, onde cada prato conta uma historia de tradicao e amor pela cozinha.
              </p>
              <p>
                Utilizamos ingredientes frescos e receitas passadas de geracao em geracao para garantir que cada refeicao seja uma experiencia memoravel. Desde os classicos bitoques aos nossos afamados peixes, tudo e preparado com o maximo cuidado.
              </p>
              <div className="pt-6">
                <img 
                  src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=200&q=80" 
                  alt="Assinatura" 
                  className="h-16 opacity-30 grayscale invert"
                />
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" 
              alt="Ambiente do restaurante" 
              className="w-full h-64 object-cover rounded-t-full shadow-2xl shadow-black mt-8 border border-tasca-border"
            />
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80" 
              alt="Prato tipico" 
              className="w-full h-80 object-cover rounded-b-full shadow-2xl shadow-black border border-tasca-border"
            />
          </div>

        </div>
      </div>
    </section>
  );
}