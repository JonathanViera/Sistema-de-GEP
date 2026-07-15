"use client";
import React from 'react';
import Image from 'next/image';

import { 
  


  TrendingUp, 
  
  Briefcase, 
  AlertCircle, 
  Clock, 
  Users, 
  Flame, 
  Calendar, 
  LogOut,
  ChevronRight,
  MapPin,
  Laptop,


  ChartNoAxesCombined,
  Timeline,
  MessageSquareText,
  MessageCircleWarning,
  Bell,


} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const chartData = [
  { name: 'Jan/26', valor: 18 },
  { name: 'Fev/26', valor: 23 },
  { name: 'Mar/26', valor: 14 },
  { name: 'Abr/26', valor: 20 },
  { name: 'Mai/26', valor: 11 },
];



export default function Dashboard() {
  return (
    <div className="dashboard-container">
      {/* Background decorativo */}
      <div className="dashboard-bg-wave">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M 0 200 C 300 150, 400 350, 800 300 C 1200 250, 1300 450, 1920 350 L 1920 1080 L 0 1080 Z" fill="#4f46e5" />
        </svg>
      </div>

      <div className="dashboard-content">
        
        {/* --- NAVBAR --- */}
        <header className="navbar-header">
          <div className="flex items-center gap-2">
<Image 
  src="/imagens/logoFocus.jpeg" 
  alt="Logótipo do SisGep" 
  width={24}                     
  height={24}                     
  className="rounded-md object-contain" 
/>
            <div className = "navbar-logo-name">
            <span className="navbar-logo-text"></span>
              FOCUS <span className="navbar-logo-sub">CONSULTORIA</span>
            </div>
          </div>

          <nav className="navbar-links">
            <a href="#" className="navbar-link-item"><ChartNoAxesCombined /> Métricas</a>
            <a href="#" className="navbar-link-item"><Calendar /> Plantões</a>
            <a href="#" className="navbar-link-item"><MessageSquareText /> Justificativas</a>
            <a href="#" className="navbar-link-item"><AlertCircle /> Denúncias</a>
            <a href="#" className="navbar-link-item"><Bell /> Notificações</a>
          </nav>

          <div className="navbar-user-area">
            <div className="navbar-user-badge">
              <span className="navbar-avatar">AC</span>
              <span className="navbar-username">Ana</span>
            </div>
            <button className="navbar-logout-btn">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* --- SAUDAÇÃO --- */}
        <section className="greeting-section">
          <span className="greeting-subtitle">Painel de Desempenho</span>
          <h1 className="greeting-title">
            Olá, Ana <span className="greeting-emoji">🐬</span>
          </h1>
          <p className="greeting-desc">Acompanhe suas métricas, rankings e desempenho coletivo</p>
        </section>

        {/* --- GRID DE CARDS --- */}
        <main className="main-grid">
          
          {/* Gráfico */}
          <section className="card-chart-container">
            <div className="space-y-4">
              <div>
                <div className="chart-header-stats">
                  <TrendingUp size={16} />
                  <span>+4 m</span>
                </div>
                <p className="chart-stat-label">Metragem do mês</p>
                <p className="chart-stat-date">Abr/2026</p>
              </div>
              <h2 className="chart-main-value">24 m</h2>
            </div>

            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#94a3b8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#94a3b8' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="valor" stroke="#1d4ed8" strokeWidth={2} dot={{ r: 4, fill: '#1d4ed8' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Coluna Direita */}
          <div className="right-column">
            
            {/* Card Plantões */}
            <section className="card-standard">
              <div className="card-icon-box">
                <Briefcase size={20} />
              </div>
              <div className="schedules-list">
                <div className="schedule-item-top">
                  <p className="schedule-title">Seg - 26/06</p>
                  <p className="schedule-time">14h → 16h</p>
                </div>

                  

                <div className="schedule-item-bottom">
                  <p className="schedule-title">Ter - 27/06</p>
                  <p className="schedule-time">11h → 13h</p>
                </div>
              </div>
            </section>

            {/* Card Justificativas */}
            <section className="card-standard">
              <div className="card-icon-box">
                <AlertCircle size={20} />
              </div>
              <div className="justifications-list">
                <div className="justification-row">
                  <span className="justification-label">Justificativa 1</span>
                  <span className="justification-date">06/06/2026</span>
                  <span className="badge-status badge-danger">Negada</span>
                </div>
                <div className="justification-row">
                  <span className="justification-label">Justificativa 2</span>
                  <span className="justification-date">08/06/2026</span>
                  <span className="badge-status badge-warning">Em análise</span>
                </div>
                <div className="justification-row">
                  <span className="justification-label">Justificativa 3</span>
                  <span className="justification-date">15/06/2026</span>
                  <span className="badge-status badge-success">Aprovada</span>
                </div>
              </div>
            </section>

          </div>
        </main>

        {/*RODAPÉ */}
        <section className="timeline-section">
          
    
          <div className="event-column">
            <span className="event-column-title-gray">Evento que Passou</span>
            <div className="event-card-base event-card-passed">
              <Clock size={18} className="text-slate-500" />
              <div>
                <p className="event-title text-slate-700">EFEJ</p>
                <p className="event-date text-slate-500">15/05/2025</p>
              </div>
              <span className="event-badge-info text-slate-600">
                <MapPin size={10} /> Presencial
              </span>
            </div>
          </div>

          {/* Evento 2 */}
          <div className="event-column">
            <span className="event-column-title-blue">Novo Evento mais Recente</span>
            <div className="event-card-base event-card-recent">
              <Users size={18} />
              <div>
                <p className="event-title">Reunião Geral</p>
                <p className="event-date">22/05/2025</p>
              </div>
              <span className="event-badge-info opacity-90">
                <Laptop size={10} /> Online
              </span>
            </div>
            <div className="timeline-arrow-blue">
              <ChevronRight size={14} />
            </div>
          </div>

          {/* Evento 3 */}
          <div className="event-column">
            <span className="event-column-title-cyan">Próximo Evento</span>
            <div className="event-card-base event-card-next">
              <Flame size={18} />
              <div>
                <p className="event-title">Imersão</p>
                <p className="event-date">30/05/2025</p>
              </div>
              <span className="event-badge-info opacity-90">
                <MapPin size={10} /> Presencial
              </span>
            </div>
            <div className="timeline-arrow-cyan">
              <ChevronRight size={14} />
            </div>
          </div>

          {/* Evento 4 */}
          <div className="event-column justify-end">
            <div className="event-card-base event-card-future">
              <Calendar size={18} />
              <div>
                <p className="event-title">EFEJ</p>
                <p className="event-date">15/05/2025</p>
              </div>
              <span className="event-badge-info opacity-90">
                <MapPin size={10} /> Presencial
              </span>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}