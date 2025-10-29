import type { SlideDefinition } from '../types/slides';

export const Slide05Structure: SlideDefinition = {
  type: 'content',
  title: 'Arquitectura corporativa',
  subtitle: 'Holding de adquisiciones + hub tecnológico para capturar comisiones y sinergias',
  content: (
    <div className="space-y-8 text-sm md:text-base">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="border border-slate-200 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Mira Convergence Holdings (Delaware)</h3>
          <ul className="space-y-2 text-slate-700">
            <li>• Vehículo de equity principal donde participa el inversor.</li>
            <li>• Controla SPVs de adquisición y la entidad tecnológica MiraLabs OS.</li>
            <li>• Distribuye cash flow vía dividendos y fees de management al inversionista.</li>
          </ul>
        </div>
        <div className="border border-slate-200 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">SPVs de adquisición (8 targets)</h3>
          <ul className="space-y-2 text-slate-700">
            <li>• Cada target se integra en un SPV individual con garantías de reps &amp; warranties.</li>
            <li>• Earn-outs atados a retención de AUM y objetivos de EBITDA post-IA.</li>
            <li>• Confianza regional: US RIA, FINMA AM, CSSF umbrella, UK FCA partner.</li>
          </ul>
        </div>
        <div className="border border-slate-200 bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-2">MiraLabs OS (TechCo)</h3>
          <ul className="space-y-2 text-slate-700">
            <li>• Entidad IP con contratos de licencia hacia cada target (fee 30-40 bps sobre AUM digitalizado).</li>
            <li>• Centraliza datos, IA, tokenización y marketplaces secundarios.</li>
            <li>• Potencial carve-out o spin-off como plataforma SaaS regulada.</li>
          </ul>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg shadow-sm">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Flujos de capital y gobernanza</h3>
        </div>
        <div className="p-6 space-y-4 text-slate-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4">
              <div className="text-sm uppercase font-semibold text-emerald-700 mb-2">Entrada de capital</div>
              <p>Equity US$35M (serie A) + línea de crédito sindicada US$40M para cerrar adquisiciones y financiar CAPEX.</p>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
              <div className="text-sm uppercase font-semibold text-blue-700 mb-2">Uso de fondos</div>
              <ul className="list-disc list-inside text-sm space-y-1">
                <li>US$24.6M adquisición targets.</li>
                <li>US$14.4M CAPEX integración IA/Web3 (120 días).</li>
                <li>US$6.0M working capital + buffer regulatorio.</li>
              </ul>
            </div>
            <div className="bg-purple-50 border border-purple-100 rounded-lg p-4">
              <div className="text-sm uppercase font-semibold text-purple-700 mb-2">Distribución</div>
              <p>
                60% de las comisiones netas retornan a Holdings como dividendos; 40% se reinvierte en crecimiento y
                adquisiciones adicionales (flywheel).
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-lg p-4">
              <div className="text-sm uppercase font-semibold text-slate-600 mb-2">Gobernanza</div>
              <ul className="space-y-1 text-sm">
                <li>• Consejo de 5 miembros (2 fundadores, 2 inversionistas, 1 independiente).</li>
                <li>• Comités de auditoría y tecnología compartidos en todo el portafolio.</li>
                <li>• KPIs mensuales: retención de AUM, margen EBITDA, % activos tokenizados.</li>
              </ul>
            </div>
            <div className="border border-slate-200 rounded-lg p-4">
              <div className="text-sm uppercase font-semibold text-slate-600 mb-2">Protección del inversor</div>
              <ul className="space-y-1 text-sm">
                <li>• Preferencia de liquidez 1.5× para la serie A.</li>
                <li>• Covenants de apalancamiento &lt;2.5× EBITDA y DSCR &gt;1.8×.</li>
                <li>• Waterfall con desempeño: 80/20 hasta 18% IRR, 70/30 thereafter.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="text-sm text-slate-500">
        Notas: estructura diseñada con White &amp; Case (asesor legal) y Mercer Capital (valuación). Las proyecciones no son
        garantía de resultados; sujetos a due diligence y aprobaciones regulatorias.
      </div>
    </div>
  )
};
