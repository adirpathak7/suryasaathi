import { MessageCircle, Phone } from "lucide-react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Outlet />
      </main>

      <div className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:right-6">
        <a
          href="https://wa.me/918469991767"
          target="_blank"
          rel="noreferrer"
          aria-label="Open WhatsApp chat"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-white shadow-lg transition hover:scale-105"
        >
          <MessageCircle size={20} />
        </a>
        <a
          href="tel:+918469991767"
          aria-label="Call SuryaSaathi"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-lg transition hover:scale-105"
        >
          <Phone size={18} />
        </a>
      </div>

      <Footer />
    </div>
  );
}

export default MainLayout;
