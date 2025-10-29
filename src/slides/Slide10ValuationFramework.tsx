import type { SlideDefinition } from '../types/slides';

export const Slide10ValuationFramework: SlideDefinition = {
  type: 'content',
  title: 'Valuación & retornos',
  subtitle: 'Entrada a múltiplos bajos con potencial de expansión tras integración',
  content: (
    <div className="space-y-8 text-sm md:text-base">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <div className="bg-slate-900 text-white p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide">Análisis de entrada</h3>
          </div>
          <div className="p-6 space-y-4 text-slate-700">
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-wide text-slate-500">Precio total adquisición</span>
              <span className="text-2xl font-light text-slate-900">$24.6M</span>
            </div>
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded">
              <div>
                <div className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-1">Múltiplo EBITDA</div>
                <div className="text-lg font-light text-slate-900">3.1×</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-1">% AUM</div>
                <div className="text-lg font-light text-slate-900">2.2%</div>
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">Comparables (Mercer Capital 2024)</div>
              <ul className="space-y-1">
                <li>• Roll-ups tradicionales: 4.5-5.5% del AUM / 6-8× EBITDA.</li>
                <li>• Gestores digitales: 6-9% del AUM / 10-12× EBITDA.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <div className="bg-slate-900 text-white p-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide">Valoración post-integración</h3>
          </div>
          <div className="p-6 space-y-4 text-slate-700">
            <div className="grid grid-cols-2 gap-3 bg-blue-50 p-3 rounded">
              <div>
                <div className="text-xs uppercase tracking-wide text-blue-700 font-semibold mb-1">Comisiones totales</div>
                <div className="text-lg font-light text-blue-900">$27.8M</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wide text-blue-700 font-semibold mb-1">EBITDA proyectado</div>
                <div className="text-lg font-light text-blue-900">$18.4M</div>
              </div>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-wide text-slate-500 font-semibold">Valoración 8-10× EBITDA</span>
              <span className="text-2xl font-light text-slate-900">$222-278M</span>
            </div>
            <div className="text-xs text-slate-500">
              Basado en múltiplos para RIAs modernizados (Cornerstone Research, Mercer Capital 2024). No garantiza transacciones
              futuras.
            </div>
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg overflow-hidden">
        <div className="bg-slate-50 p-4 border-b border-slate-200">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900">Escenarios de salida</h3>
        </div>
        <div className="p-6 overflow-x-auto">
          <table className="min-w-[620px] w-full text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="p-3 text-left font-semibold uppercase tracking-wide text-xs">Escenario</th>
                <th className="p-3 text-right font-semibold uppercase tracking-wide text-xs">Valoración</th>
                <th className="p-3 text-right font-semibold uppercase tracking-wide text-xs">Múltiplo EBITDA</th>
                <th className="p-3 text-right font-semibold uppercase tracking-wide text-xs">MOIC (Serie A)</th>
                <th className="p-3 text-right font-semibold uppercase tracking-wide text-xs">IRR (4 años)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              <tr className="bg-red-50">
                <td className="p-3 font-semibold text-slate-900">Conservador</td>
                <td className="p-3 text-right">$180M</td>
                <td className="p-3 text-right">8×</td>
                <td className="p-3 text-right">2.1×</td>
                <td className="p-3 text-right">22%</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-900">Base</td>
                <td className="p-3 text-right">$240M</td>
                <td className="p-3 text-right">10×</td>
                <td className="p-3 text-right">3.0×</td>
                <td className="p-3 text-right">32%</td>
              </tr>
              <tr className="bg-blue-50">
                <td className="p-3 font-semibold text-slate-900">Expansión</td>
                <td className="p-3 text-right">$320M</td>
                <td className="p-3 text-right">12×</td>
                <td className="p-3 text-right text-blue-700">4.2×</td>
                <td className="p-3 text-right text-blue-700">41%</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-900">UPSIDE - spin-off tech</td>
                <td className="p-3 text-right">$420M</td>
                <td className="p-3 text-right">14× + valuación TechCo</td>
                <td className="p-3 text-right">5.8×</td>
                <td className="p-3 text-right">52%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg overflow-hidden">
        <div className="bg-slate-50 p-4 border-b border-slate-200">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-900">Tesis de creación de valor</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-slate-700">
          <div className="bg-emerald-50 border border-emerald-100 rounded p-4">
            <div className="text-sm uppercase tracking-wide text-emerald-700 font-semibold mb-2">Expansión múltiplo</div>
            <p>Entrada a 3.1× EBITDA → salida objetivo 10×+ tras integración IA/Web3 y tokenización.</p>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded p-4">
            <div className="text-sm uppercase tracking-wide text-blue-700 font-semibold mb-2">Optimización margen</div>
            <p>Reducción de costos 32% (IA) + fees de plataforma → margen EBITDA 56%.</p>
          </div>
          <div className="bg-purple-50 border border-purple-100 rounded p-4">
            <div className="text-sm uppercase tracking-wide text-purple-700 font-semibold mb-2">Opcionalidad TechCo</div>
            <p>Licenciamiento MiraOS a terceros añade múltiplo SaaS y abre ruta de spin-off/IPO.</p>
          </div>
        </div>
      </div>

      <div className="text-sm text-slate-500">
        Fuentes: Mercer Capital RIA Valuation Insights Q2 2024; Cornerstone Research Asset Management M&amp;A 2024; Deloitte Future
        of RIAs 2025; análisis interno MiraLabs. Escenarios referenciales, no garantizados.
      </div>
    </div>
  )
};
