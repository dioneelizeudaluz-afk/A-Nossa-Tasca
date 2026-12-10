import { SectionTitle } from "../components/ui/SectionTitle";
import { ReservationForm } from "../components/reservas/ReservationForm";

export function Reservations() {
  return (
    <main className="pt-20 md:pt-32 pb-24 min-h-screen bg-tasca-black">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-0">
        <SectionTitle 
          title="Finalizar Reserva" 
          subtitle="Reveja os detalhes e confirme a sua solicitacao." 
          light
        />
        <ReservationForm />
      </div>
    </main>
  );
}