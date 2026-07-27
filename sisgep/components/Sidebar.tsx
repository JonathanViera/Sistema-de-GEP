"use client";
import React from "react";
import { X } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: Props) {
  return (
    <>
      {open && <div className="fixed inset-0 bg-black/40 z-40 md:hidden" onClick={onClose} />}

      <aside
        className={`fixed top-0 left-0 h-screen w-72 bg-white shadow-2xl z-50 transition-all duration-300 md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-20 flex items-center justify-between px-6 border-b">
          <h2 className="text-2xl font-bold text-blue-700">FOCUS</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:-red-100 transition" aria-label="Fechar menu">
            <X />
          </button>
        </div>

        <nav className="p-5 space-y-2">
          {[
            "Métricas",
            "Plantões",
            "Justificativas",
            "Denúncias",
            "Notificações",
          ].map((item) => (
            <button key={item} className="w-full text-left rounded-xl p-3 hover:bg-blue-50 transition">
              {item}
            </button>
          ))}
          <button className="w-full mt-8 rounded-xl p-3 text-red-600 hover:bg-red-50">Logout</button>
        </nav>
      </aside>
    </>
  );
}
