"use client";
import React from "react";
import Image from "next/image";
import {
  Menu,
  Bell,
  LogOut,
  ChartNoAxesCombined,
  Calendar,
  MessageSquareText,
  AlertCircle,
} from "lucide-react";

type Props = {
  onOpen: () => void;
};

export default function Navbar({ onOpen }: Props) {
  return (
    <header className="navbar-header">
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="md:hidden rounded-full p-2 text-blue-700 hover:bg-blue-50"
          onClick={onOpen}
          aria-label="Abrir menu"
        >
          <Menu size={20} />
        </button>
        <Image
          src="/imagens/focus-logo.png"
          alt="Logótipo do SisGep"
          width={28}
          height={28}
          className="rounded-md object-contain"
        />
        
        <div className="navbar-logo-name">
            <a href="/home">
          <span className="navbar-logo-text"></span>
          FOCUS <span className="navbar-logo-sub">CONSULTORIA</span></a>
        </div>
      </div>

      <nav className="navbar-links">
        <a href="/metricas" className="navbar-link-item">      <ChartNoAxesCombined /> Métricas</a>
        <a href="/plantoes" className="navbar-link-item">      <Calendar /> Plantões</a>
        <a href="/justificativas" className="navbar-link-item"><MessageSquareText /> Justificativas</a>
        <a href="/denuncias" className="navbar-link-item">     <AlertCircle /> Denúncias</a>
      </nav>

      <div className="navbar-user-area">
        <a href="/notificacoes" className="navbar-link-item">  <Bell /></a>
        <div className="navbar-user-badge">
         <a href="/controle-Menu"> <span className="navbar-avatar">AC</span></a>
          <span className="navbar-username">Ana</span>
        </div>
        <button className="navbar-logout-btn">
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
