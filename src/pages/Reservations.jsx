import { SectionTitle } from "../components/ui/SectionTitle";
import { ReservationForm } from "../components/reservas/ReservationForm";

export function Reservations() {
  return (
    <main className="pt-24 md:pt-32 pb-24 min-h-screen bg-tasca-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle 
          title="Reservar Mesa" 
          subtitle="Preencha o formulario para solicitar a sua reserva." 
        />
        <ReservationForm />
      </div>
    </main>
  );
}