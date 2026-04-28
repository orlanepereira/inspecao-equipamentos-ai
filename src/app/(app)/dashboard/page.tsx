"use client";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { ShieldCheck, AlertTriangle, XCircle, ClipboardList, TrendingUp } from "lucide-react";

const trend = [
  { mes: "Nov", conformidade: 61, auditorias: 4 },
  { mes: "Dez", conformidade: 65, auditorias: 5 },
  { mes: "Jan", conformidade: 70, auditorias: 6 },
  { mes: "Fev", conformidade: 74, auditorias: 7 },
  { mes: "Mar", conformidade: 79, auditorias: 8 },
  { mes: "Abr", conformidade: 84, auditorias: 9 },
];

const nrBar = [
  { nr: "NR-01", conformidade: 92 },
  { nr: "NR-05", conformidade: 78 },
  { nr: "NR-06", conformidade: 88 },
  { nr: "NR-09", conformidade: 65 },
  { nr: "NR-10", conformidade: 71 },
  { nr: "NR-12", conformidade: 55 },
  { nr: "NR-17", conformidade: 80 },
  { nr: "NR-35", conformidade: 60 },
];

const pie = [
  { name: "Conforme",     value: 54, color: "#16a34a" },
  { name: "Atenção",      value: 23, color: "#ca8a04" },
  { name: "Não Conforme", value: 23, color: "#dc2626" },
];

const recentAudits = [
  { empresa: "Metalúrgica Souza", data: "25/04/2026", nrs: "NR-12, NR-06", conformidade: 72, status: "concluida" },
  { empresa: "Construtora ABC",   data: "22/04/2026", nrs: "NR-18, NR-35", conformidade: 58, status: "revisao" },
  { empresa: "Frigorífico Norte", data: "18/04/2026", nrs: "NR-36, NR-01", conformidade: 81, status: "concluida" },
  { empresa: "Indústria Química X", data: "14/04/2026", nrs: "NR-09, NR-10", conformidade: 67, status: "em_andamento" },
];

const statusLabel: Record<string, string> = {
  concluida: "Concluída", revisao: "Revisão", em_andamento: "Em andamento",
};
const statusColor: Record<string, string> = {
  concluida: "badge-green", revisao: "badge-yellow", em_andamento: "badge-blue",
};

function KPI({ icon: Icon, label, value, sub, color }: {
  icon: React.ElementType; label: string; value: string | number; sub: string; color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <p className="text-slate-500 text-sm">{label}</p>
        <p className="text-2xl font-bold text-slate-900 leading-tight">{value}</p>
        <p className="text-slate-400 text-xs mt-0.5">{sub}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-0.5">Visão geral das auditorias de Segurança do Trabalho</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KPI icon={ClipboardList}  label="Total de Auditorias" value={39}   sub="+4 este mês"      color="bg-blue-500" />
        <KPI icon={ShieldCheck}    label="Conformidade Geral"  value="84%"  sub="+5% vs. mês ant." color="bg-green-500" />
        <KPI icon={AlertTriangle}  label="Itens Críticos"      value={12}   sub="Prioridade alta"  color="bg-amber-500" />
        <KPI icon={XCircle}        label="Ações em Aberto"     value={27}   sub="Prazo vencendo"   color="bg-red-500" />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* trend */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="font-semibold text-slate-800">Evolução da Conformidade</p>
              <p className="text-slate-400 text-xs">Últimos 6 meses</p>
            </div>
            <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
              <TrendingUp size={14} /> +23 p.p.
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={trend}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 100]} tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} unit="%" />
              <Tooltip formatter={(v) => [`${v}%`, "Conformidade"]} />
              <Area type="monotone" dataKey="conformidade" stroke="#3b82f6" strokeWidth={2} fill="url(#grad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* pie */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="font-semibold text-slate-800 mb-1">Status dos Itens</p>
          <p className="text-slate-400 text-xs mb-4">Distribuição geral</p>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={pie} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={75}>
                {pie.map((d) => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip formatter={(v, n) => [`${v}%`, n]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {pie.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-slate-600">{d.name}</span>
                </div>
                <span className="font-semibold text-slate-700">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* bar por NR */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 p-5">
          <p className="font-semibold text-slate-800 mb-1">Conformidade por NR</p>
          <p className="text-slate-400 text-xs mb-4">NRs auditadas neste período</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={nrBar} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#94a3b8" }} unit="%" axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="nr" tick={{ fontSize: 11, fill: "#64748b" }} width={44} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => [`${v}%`, "Conformidade"]} />
              <Bar dataKey="conformidade" radius={4}>
                {nrBar.map((d) => (
                  <Cell key={d.nr} fill={d.conformidade >= 80 ? "#16a34a" : d.conformidade >= 65 ? "#ca8a04" : "#dc2626"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* semáforo rápido */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <p className="font-semibold text-slate-800 mb-1">Semáforo de Risco</p>
          <p className="text-slate-400 text-xs mb-4">Por nível de criticidade</p>
          <div className="space-y-3">
            {[
              { label: "Crítico",   count: 3,  pct: 8,  color: "bg-red-500" },
              { label: "Alto",      count: 9,  pct: 23, color: "bg-orange-400" },
              { label: "Médio",     count: 14, pct: 36, color: "bg-yellow-400" },
              { label: "Baixo",     count: 13, pct: 33, color: "bg-green-500" },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium">{r.label}</span>
                  <span className="text-slate-400">{r.count} itens</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className={`${r.color} h-2 rounded-full`} style={{ width: `${r.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent audits table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <p className="font-semibold text-slate-800">Auditorias Recentes</p>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-slate-50">
            <tr>
              {["Empresa", "Data", "NRs Auditadas", "Conformidade", "Status"].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {recentAudits.map((a) => (
              <tr key={a.empresa} className="hover:bg-slate-50 transition-colors">
                <td className="px-5 py-3 font-medium text-slate-800">{a.empresa}</td>
                <td className="px-5 py-3 text-slate-500">{a.data}</td>
                <td className="px-5 py-3 text-slate-500">{a.nrs}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-slate-100 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${a.conformidade >= 80 ? "bg-green-500" : a.conformidade >= 65 ? "bg-yellow-500" : "bg-red-500"}`}
                        style={{ width: `${a.conformidade}%` }}
                      />
                    </div>
                    <span className="text-slate-700 font-medium">{a.conformidade}%</span>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    a.status === "concluida" ? "bg-green-100 text-green-700" :
                    a.status === "revisao"   ? "bg-yellow-100 text-yellow-700" :
                                              "bg-blue-100 text-blue-700"
                  }`}>
                    {statusLabel[a.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
