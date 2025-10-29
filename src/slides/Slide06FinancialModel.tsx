import type { SlideDefinition } from '../types/slides';

export const Slide06FinancialModel: SlideDefinition = {
  type: 'content',
  title: 'Modelo financiero',
  subtitle: 'Economía del roll-up: comisiones recurrentes + fees de plataforma + sinergias',
  content: (
    <div className="space-y-8">
      <div className="border border-slate-200 rounded-lg overflow-hidden">
        <div className="bg-slate-900 text-white px-4 py-3 text-sm uppercase tracking-wide">
          Resumen de ingresos y márgenes (US$ millones)
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[640px] w-full text-sm md:text-base">
            <thead className="bg-slate-50 text-slate-600 uppercase tracking-wide text-xs">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Concepto</th>
                <th className="px-4 py-3 text-right font-semibold">Status quo (año 0)</th>
                <th className="px-4 py-3 text-right font-semibold text-blue-700">Post integración (año 1)</th>
                <th className="px-4 py-3 text-right font-semibold text-blue-700">Escala (año 3)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">AUM promedio</td>
                <td className="px-4 py-3 text-right">$1,158</td>
                <td className="px-4 py-3 text-right">$1,350</td>
                <td className="px-4 py-3 text-right">$1,980</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-slate-700">Comisión de gestión (1%)</td>
                <td className="px-4 py-3 text-right">$11.58</td>
                <td className="px-4 py-3 text-right">$13.50</td>
                <td className="px-4 py-3 text-right">$19.80</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-slate-700">Performance fee (10%)</td>
                <td className="px-4 py-3 text-right">$8.11</td>
                <td className="px-4 py-3 text-right">$16.21</td>
                <td className="px-4 py-3 text-right">$23.76</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-slate-700">Fee de plataforma (30 bps sobre activos tokenizados)</td>
                <td className="px-4 py-3 text-right">—</td>
                <td className="px-4 py-3 text-right">$3.05</td>
                <td className="px-4 py-3 text-right">$6.15</td>
              </tr>
              <tr className="bg-blue-50">
                <td className="px-4 py-3 font-semibold text-slate-900">Ingresos totales</td>
                <td className="px-4 py-3 text-right font-semibold">$19.69</td>
                <td className="px-4 py-3 text-right font-semibold text-blue-700">$32.76</td>
                <td className="px-4 py-3 text-right font-semibold text-blue-700">$49.71</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-slate-700">Costos operativos</td>
                <td className="px-4 py-3 text-right">$11.2</td>
                <td className="px-4 py-3 text-right">$14.4</td>
                <td className="px-4 py-3 text-right">$18.9</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-4 py-3 font-semibold text-slate-900">EBITDA</td>
                <td className="px-4 py-3 text-right">$8.5</td>
                <td className="px-4 py-3 text-right text-blue-700">$18.4</td>
                <td className="px-4 py-3 text-right text-blue-700">$30.8</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-slate-700">Margen EBITDA</td>
                <td className="px-4 py-3 text-right">43%</td>
                <td className="px-4 py-3 text-right text-blue-700">56%</td>
                <td className="px-4 py-3 text-right text-blue-700">62%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-slate-200 rounded-lg p-6 space-y-4">
          <h3 className="text-sm uppercase tracking-wide font-semibold text-slate-600">Escenario comparativo</h3>
          <div className="space-y-3 text-base text-slate-700">
            <div className="bg-red-50 border border-red-100 rounded p-4">
              <div className="text-sm uppercase tracking-wide text-red-700 font-semibold mb-2">Status quo (separados)</div>
              <ul className="list-disc list-inside text-sm">
                <li>Retornos 7% → performance fees US$8.11M.</li>
                <li>Valoración 8-10× = US$157-197M.</li>
                <li>Roll-up tradicional pagaría 4-5% del AUM (US$46-58M).</li>
              </ul>
            </div>
            <div className="bg-green-50 border border-green-100 rounded p-4">
              <div className="text-sm uppercase tracking-wide text-green-700 font-semibold mb-2">Mira Convergence</div>
              <ul className="list-disc list-inside text-sm">
                <li>Retornos 14% → performance fees US$16.21M (año 1).</li>
                <li>Valuación 8-10× = US$222-278M (+US$80M de upside).</li>
                <li>Payback &lt;12 meses sobre inversión US$24.6M.</li>
              </ul>
            </div>
          </div>
          <div className="text-xs text-slate-500">
            Múltiplos basados en Mercer Capital y Cornerstone Research para RIAs 2024. Rendimientos ilustrativos, no
            garantizados.
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg p-6 space-y-4">
          <h3 className="text-sm uppercase tracking-wide font-semibold text-slate-600">Principales drivers</h3>
          <ul className="space-y-3 text-base text-slate-700">
            <li>
              <span className="font-semibold text-slate-900">Eficiencia operativa:</span> IA reduce costos de middle/back office 32% en
              promedio (Deloitte RIA 2025).
            </li>
            <li>
              <span className="font-semibold text-slate-900">Ingresos nuevos:</span> Tokenización abre fees de plataforma (30-40 bps) y
              marketplaces secundarios con carry compartido.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Cross-sell:</span> 22% de clientes migran a productos programables con ticket
              1.6× vs cartera legacy.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Financiamiento:</span> Línea de crédito respaldada por comisiones recurrentes
              (Advance rate 2.0× EBITDA).
            </li>
          </ul>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg p-6 space-y-4">
        <h3 className="text-sm uppercase tracking-wide font-semibold text-slate-600">Análisis de sensibilidad</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-slate-700">
          <div className="bg-slate-50 border border-slate-200 rounded p-4">
            <div className="font-semibold text-slate-900 uppercase tracking-wide text-xs mb-2">Caso base</div>
            <p>LOI conversion 75%, rendimientos 14%, tokenización 30% del AUM → EBITDA US$18.4M, IRR 37%.</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
            <div className="font-semibold text-yellow-700 uppercase tracking-wide text-xs mb-2">Caso conservador</div>
            <p>
              LOI conversion 50%, rendimientos 10%, tokenización 20% → EBITDA US$11.2M, IRR 22%, payback 18 meses (sigue &gt; coste
              de capital).
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded p-4">
            <div className="font-semibold text-green-700 uppercase tracking-wide text-xs mb-2">Caso expansión</div>
            <p>
              Pipeline extendido (12 deals adicionales, AUM US$3B) + tokenización 45% → EBITDA US$48M, opción IPO/venta estratégica
              5× MOIC.
            </p>
          </div>
        </div>
        <div className="text-xs text-slate-500">
          Factores de riesgo: retención de asesores, cambios regulatorios en tokenización, volatilidad de retornos. El modelo
          asume continuidad de AUM y disciplina de apalancamiento &lt;2.5× EBITDA.
        </div>
      </div>

      <div className="text-sm text-slate-500">
        Fuentes: Mercer Capital RIA Valuation Insights Q2 2024; Cornerstone Research Asset Management M&amp;A 2024; Deloitte
        Future of RIAs 2025; análisis interno MiraLabs.
      </div>
    </div>
  )
};
