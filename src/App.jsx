import { Routes, Route } from "react-router-dom";
import { TopBar } from "./components/layout/TopBar";
import { MobileBottomNav } from "./components/layout/MobileBottomNav";
import { Footer } from "./components/layout/Footer";
import { WhatsAppButton } from "./components/layout/WhatsAppButton";
import { CartDrawer } from "./components/cart/CartDrawer";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Gallery } from "./pages/Gallery";
import { Menu } from "./pages/Menu";
import { Reservations } from "./pages/Reservations";
import { Contacts } from "./pages/Contacts";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-tasca-black">
      <TopBar />
      <main className="flex-grow pb-16 md:pb-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/galeria" element={<Gallery />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reservas" element={<Reservations />} />
          <Route path="/contactos" element={<Contacts />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileBottomNav />
      <CartDrawer />
    </div>
  );
}

export default App;