"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Camera, FileText, ClipboardList,
  ListChecks, Bot, BarChart3, Settings, ShieldCheck,
} from "lucide-react";

const nav = [
  { href: "/dashboard",           label: "Dashboard",          icon: LayoutDashboard },
  { href: "/analise-imagens",     label: "Análise de Imagens", icon: Camera },
  { href: "/analise-documentos",  label: "Análise de Docs",    icon: FileText },
  { href: "/auditoria",           label: "Motor de Auditoria", icon: ClipboardList },
  { href: "/plano-acao",          label: "Plano de Ação",      icon: ListChecks },
  { href: "/assistente",          label: "Assistente IA",      icon: Bot },
  { href: "/relatorios",          label: "Relatórios",         icon: BarChart3 },
  { href: "/configuracoes",       label: "Configurações",      icon: Settings },
];

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="w-64 shrink-0 bg-slate-900 flex flex-col min-h-screen">
      {/* logo */}
      <div className="px-5 py-5 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
            <ShieldCheck size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">AuditNR</p>
            <p className="text-slate-400 text-xs">Segurança do Trabalho</p>
          </div>
        </div>
      </div>

      {/* nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = path === href || path.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? "bg-blue-500/15 text-blue-400"
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* footer */}
      <div className="px-5 py-4 border-t border-slate-800">
        <p className="text-slate-500 text-xs">Portaria MTE 3.214/78</p>
        <p className="text-slate-600 text-xs">NR-01 a NR-38</p>
      </div>
    </aside>
  );
}
