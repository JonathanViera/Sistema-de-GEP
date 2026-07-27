"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Bell,
  LogOut,
  Calendar,
  AlertCircle,
  MessageSquareText,
  ChartNoAxesCombined,
  Ruler,
} from "lucide-react";

export default function Dashboard() {
  const [menuAberto, setMenuAberto] = useState(false);

  const cards = [
    {
      titulo: "Denúncias",
      subtitulo: "Todas as denúncias feitas",
      cor: "bg-[#C47B84]",
      href: "/denuncias",
      icon: AlertCircle,
    },
    {
      titulo: "Plantões",
      subtitulo: "Todos os plantões",
      cor: "bg-[#6F72B7]",
      href: "/plantoes",
      icon: Calendar,
    },
    {
      titulo: "Justificativas",
      subtitulo: "Todas as justificativas feitas",
      cor: "bg-[#7DBE98]",
      href: "/justificativas",
      icon: MessageSquareText,
    },
    {
      titulo: "Metragens",
      subtitulo: "A criação de metragens",
      cor: "bg-[#C8A06F]",
      href: "/metragens",
      icon: Ruler,
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden pt-24 bg-gradient-to-br from-[#dce7fb] via-[#edf4ff] to-[#cfdcff]">

      {/* Overlay */}

      {menuAberto && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMenuAberto(false)}
        />
      )}

      {/* Drawer */}

      <aside
        className={`
          fixed
          top-0
          left-0
          h-screen
          w-72
          bg-white
          shadow-2xl
          z-50
          transition-all
          duration-300
          md:hidden
          ${menuAberto ? "translate-x-0" : "-translate-x-full"}
        `}
      >



      </aside>

      {/* Navbar */}

      {/* Conteúdo */}

      <section className="relative z-10 max-w-6xl mx-auto px-6 py-10">

        <h3 className="text-center text-blue-700 font-semibold tracking-wide text-2xl">
          PAINEL DE CONTROLE
        </h3>

        <h1 className="text-center text-6xl font-black mt-2">
          Olá, Gepiano! 🦈
        </h1>

        <p className="text-center text-gray-600 mt-4">
          Verifique denúncias, justificativas, aplique metragens e analise plantões.
        </p>

        {/* Os cards começam aqui */}

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.titulo}
                className="flex flex-col items-center"
              >

      {/* Título */}

      <h2
        className={`
          text-4xl
          font-bold
          mb-4

          ${
            card.titulo === "Denúncias"
              ? "text-[#C46D77]"
              : card.titulo === "Plantões"
              ? "text-[#6869B7]"
              : card.titulo === "Justificativas"
              ? "text-[#6FA88C]"
              : "text-[#C89B64]"
          }
        `}
      >

        {card.titulo}

      </h2>

      {/* Card */}

      <Link
        href={card.href}
        className={`
          ${card.cor}

          w-full
          max-w-[360px]
          h-[260px]

          rounded-[28px]

          shadow-xl

          hover:scale-105
          hover:shadow-2xl

          transition-all
          duration-300

          flex
          flex-col
          justify-center
          items-center

          text-white
        `}
      >

        <div
          className="
            w-20
            h-20

            rounded-full

            border-2
            border-white/70

            flex
            items-center
            justify-center

            mb-6
          "
        >

          <Icon size={40} />

        </div>

        <h3
          className="
            text-3xl
            font-bold
            text-center
          "
        >

          Clique aqui para acessar

        </h3>

        <p
          className="
            mt-4
            text-lg
            text-center
            opacity-90
            px-6
          "
        >

          {card.subtitulo}

        </p>

      </Link>

              </div>
            );
          })}
        </div>

        {/* Espaço inferior */}

<div className="h-16" />
      </section>

      {/* Rodapé */}

<footer className="relative z-10 mt-10 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-3xl bg-white/40 backdrop-blur-lg border border-white/40 py-5 px-8 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-gray-600 text-sm">© 2026 Focus • Sistema de Justificativas</p>
            <div className="flex gap-6 text-sm text-gray-500">
              <button className="hover:text-blue-700 transition">Política de Privacidade</button>
              <button className="hover:text-blue-700 transition">Termos de Uso</button>
              <button className="hover:text-blue-700 transition">Suporte</button>
            </div>
          </div>
        </div>
      </footer>

    </main>

  );

}