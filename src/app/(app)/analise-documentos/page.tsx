export default function Page() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Analise Documentos</h1>
        <p className="text-slate-500 text-sm mt-0.5">Em construção</p>
      </div>
      <div className="bg-white rounded-xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <p className="text-slate-700 font-semibold text-lg">Funcionalidade em desenvolvimento</p>
        <p className="text-slate-400 text-sm mt-1 max-w-sm">Esta seção será implementada em breve. Acesse o Dashboard para ver o que já está disponível.</p>
      </div>
    </div>
  );
}
