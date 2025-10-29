import type { SlideDefinition } from '../types/slides';

export const Slide07InvestmentTerms: SlideDefinition = {
  type: 'content',
  title: 'Condiciones de inversión',
  subtitle: 'Facilidad equity + crédito estructurado alineada al despliegue de adquisiciones',
  content: (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm md:text-base">
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <div className="bg-slate-900 text-white p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">Tramo A</div>
            <h3 className="text-lg font-semibold">Equity preferente Serie A</h3>
          </div>
          <div className="p-6 space-y-4 text-slate-700">
            <div>
              <div className="text-2xl font-light text-slate-900 mb-1">$20M</div>
              <div className="text-sm text-slate-500">Capital objetivo</div>
            </div>
            <ul className="space-y-2">
              <li>• Valoración pre-money objetivo: US$120M (post money US$140M).</li>
              <li>• Preferencia de liquidez 1.5× no participativa.</li>
              <li>• Derechos pro-rata, información y veto en apalancamiento &gt;2.5×.</li>
              <li>• 1 asiento en consejo + 1 observador.</li>
            </ul>
            <div className="text-sm text-slate-500">
              Uso: cierre de adquisiciones (8 targets) + costeo inicial de integración IA/Web3.
            </div>
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <div className="bg-slate-900 text-white p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">Tramo B</div>
            <h3 className="text-lg font-semibold">Línea de crédito revolvente</h3>
          </div>
          <div className="p-6 space-y-4 text-slate-700">
            <div>
              <div className="text-2xl font-light text-slate-900 mb-1">$15M</div>
              <div className="text-sm text-slate-500">Compromiso inicial</div>
            </div>
            <ul className="space-y-2">
              <li>• Tasa SOFR + 450 bps, covenant DSCR &gt;1.8×.</li>
              <li>• Garantía: comisiones recurrentes + prenda sobre acciones de SPVs.</li>
              <li>• Periodo de disposiciones 24 meses, amortización bullet año 5.</li>
              <li>• Step-up de margen si apalancamiento &gt;2.0×.</li>
            </ul>
            <div className="text-sm text-slate-500">
              Uso: CAPEX tecnológico (US$14.4M), working capital y buffers regulatorios.
            </div>
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Estructura de retornos</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm md:text-base text-slate-700">
          <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4">
            <div className="text-xs uppercase tracking-wide text-emerald-700 font-semibold mb-2">Dividendo preferente</div>
            <p>8% preferente acumulativo pagadero a partir del mes 18 (una vez completada integración).</p>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
            <div className="text-xs uppercase tracking-wide text-blue-700 font-semibold mb-2">Waterfall</div>
            <ul className="list-disc list-inside text-sm">
              <li>80/20 GP-LP hasta 18% IRR.</li>
              <li>70/30 entre 18-30% IRR.</li>
              <li>60/40 &gt;30% IRR.</li>
            </ul>
          </div>
          <div className="bg-purple-50 border border-purple-100 rounded-lg p-4">
            <div className="text-xs uppercase tracking-wide text-purple-700 font-semibold mb-2">Opcionalidad</div>
            <p>Conversión a equity común automática a 1.5× múltiplo de capital o en evento de liquidez (IPO/venta).</p>
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Uso de fondos</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-light text-slate-900 mb-1">$24.6M</div>
              <div className="text-sm uppercase tracking-wide text-slate-600">Adquisiciones</div>
              <div className="text-xs text-slate-500 mt-1">Pago inicial + earn-outs garantizados</div>
            </div>
            <div>
              <div className="text-2xl font-light text-slate-900 mb-1">$14.4M</div>
              <div className="text-sm uppercase tracking-wide text-slate-600">Integración IA/Web3</div>
              <div className="text-xs text-slate-500 mt-1">Squads, licencias, tokenización, compliance</div>
            </div>
            <div>
              <div className="text-2xl font-light text-slate-900 mb-1">$3.0M</div>
              <div className="text-sm uppercase tracking-wide text-slate-600">Working capital</div>
              <div className="text-xs text-slate-500 mt-1">Buffer regulatorio y contingencias</div>
            </div>
            <div>
              <div className="text-2xl font-light text-slate-900 mb-1">$3.0M</div>
              <div className="text-sm uppercase tracking-wide text-slate-600">Fondo de oportunidades</div>
              <div className="text-xs text-slate-500 mt-1">Pipeline adicional (12 targets) y M&amp;A bolt-ons</div>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Hitos y cronograma</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-slate-700">
          <div className="bg-slate-50 border border-slate-200 rounded p-4">
            <div className="text-xs uppercase tracking-wide text-slate-600 font-semibold mb-1">Q1 2026</div>
            <p>Cierre simultáneo de 3 targets (US$6.8M) + inicio integración IA.</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded p-4">
            <div className="text-xs uppercase tracking-wide text-slate-600 font-semibold mb-1">Q3 2026</div>
            <p>Tokenización de productos core (30% AUM) + lanzamiento marketplace secundario.</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded p-4">
            <div className="text-xs uppercase tracking-wide text-slate-600 font-semibold mb-1">Q1 2027</div>
            <p>Comisiones totales ≥US$27M; apalancamiento &lt;2.0×; EBITDA ≥US$18M.</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded p-4">
            <div className="text-xs uppercase tracking-wide text-slate-600 font-semibold mb-1">Q4 2027</div>
            <p>Opciones de liquidez: Serie B estratégica, venta parcial o listar TechCo.</p>
          </div>
        </div>
      </div>

      <div className="text-sm text-slate-500">
        Term sheet indicativo; sujeto a due diligence, aprobaciones de consejo y estructuración legal definitiva. Los retornos
        proyectados no están garantizados.
      </div>
    </div>
  )
};
