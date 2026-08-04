"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  ChartNoAxesCombined,
  Calendar,
  MessageSquareText,
  AlertCircle,
  Bell,
  LogOut,
} from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

const menuItems = [
  {
    nome: "Métricas",
    href: "/metricas",
    icon: ChartNoAxesCombined,
  },
  {
    nome: "Plantões",
    href: "/plantoes",
    icon: Calendar,
  },
  {
    nome: "Justificativas",
    href: "/justificativas",
    icon: MessageSquareText,
  },
  {
    nome: "Denúncias",
    href: "/denuncias",
    icon: AlertCircle,
  },
  {
    nome: "Notificações",
    href: "/notificacoes",
    icon: Bell,
  },
];

export default function Sidebar({
  open,
  onClose,
}: Props) {
  const pathname = usePathname();

  return (
    <>
      {/* Overlay */}

      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}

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

          transition-transform
          duration-300

          md:hidden

          ${
            open
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >

        {/* Cabeçalho */}

        <div className="h-20 flex items-center justify-between px-6 border-b">

          <div>

            <h2 className="text-2xl font-bold text-blue-700">
              FOCUS
            </h2>

            <span className="text-xs text-slate-500">
              CONSULTORIA
            </span>

          </div>

          <button
            onClick={onClose}
            className="
              rounded-full
              p-2

              hover:bg-slate-100

              transition
            "
          >
            <X />
          </button>

        </div>

        {/* Menu */}

        <nav className="p-4 space-y-2">

          {menuItems.map((item) => {

            const Icon = item.icon;

            const ativo =
              pathname === item.href;

            return (

              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`
                  flex
                  items-center
                  gap-3

                  rounded-xl

                  px-4
                  py-3

                  transition-all

                  ${
                    ativo
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  }
                `}
              >

                <Icon size={20} />

                <span className="font-medium">
                  {item.nome}
                </span>

              </Link>

            );

          })}

        </nav>

        {/* Rodapé */}

        <div className="absolute bottom-6 left-0 w-full px-4">

          <button
            className="
              w-full

              flex
              items-center
              justify-center
              gap-2

              rounded-xl

              py-3

              text-red-600

              hover:bg-red-50

              transition
            "
          >

            <LogOut size={18} />

            Sair

          </button>

        </div>

      </aside>
    </>
  );
}