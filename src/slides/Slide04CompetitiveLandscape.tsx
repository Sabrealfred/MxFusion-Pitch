import type { SlideDefinition } from '../types/slides';

export const Slide04CompetitiveLandscape: SlideDefinition = {
  type: 'content',
  title: 'Panorama competitivo',
  subtitle: 'Cómo se posiciona nuestro roll-up frente a consolidadores tradicionales y digitales',
  content: (
    <div className="space-y-8">
      <div className="border border-slate-200">
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between text-base">
          <div>
            <h3 className="text-base uppercase tracking-wide font-semibold">Benchmark de consolidadores</h3>
            <p className="text-sm text-slate-300">
              Comparativa en múltiplos, capacidades digitales, velocidad de integración y diferenciadores tecnológicos
            </p>
          </div>
          <div className="text-right text-sm text-slate-400 uppercase tracking-wide">
            Fuente: Mercer Capital, McKinsey RIA Roll-Up 2024, filings corporativos
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[880px] w-full text-sm md:text-base">
            <thead className="bg-slate-50 text-slate-600 uppercase tracking-wide text-sm">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Criterio</th>
                <th className="px-4 py-3 text-center font-semibold text-slate-900">Mira Convergence</th>
                <th className="px-4 py-3 text-center font-semibold">Focus Financial</th>
                <th className="px-4 py-3 text-center font-semibold">Hightower Advisors</th>
                <th className="px-4 py-3 text-center font-semibold">Dynasty FP</th>
                <th className="px-4 py-3 text-center font-semibold">CI Private Wealth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr className="bg-blue-50">
                <td className="px-4 py-3 font-semibold text-slate-900">Ticket promedio / múltiplo</td>
                <td className="px-4 py-3 text-center font-semibold text-blue-700">&lt;3.2× EBITDA | &lt;2.2% AUM</td>
                <td className="px-4 py-3 text-center">7-10× EBITDA | 4-5% AUM</td>
                <td className="px-4 py-3 text-center">6-8× EBITDA | 3-4% AUM</td>
                <td className="px-4 py-3 text-center">6-7× EBITDA | 3-4% AUM</td>
                <td className="px-4 py-3 text-center">5-7× EBITDA | 3-4% AUM</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">Stack tecnológico</td>
                <td className="px-4 py-3 text-center text-blue-700 font-semibold">
                  MiraLabs OS (IA + tokenización + identidad programable)
                </td>
                <td className="px-4 py-3 text-center">CRM / portales legacy (Salesforce, Tamarac)</td>
                <td className="px-4 py-3 text-center">Sistemas híbridos, sin tokenización</td>
                <td className="px-4 py-3 text-center">Plataforma abierta, foco marketplace</td>
                <td className="px-4 py-3 text-center">Integraciones best-of-breed, manual</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-4 py-3 font-semibold text-slate-900">Tiempo medio de integración</td>
                <td className="px-4 py-3 text-center text-blue-700 font-semibold">120 días / firma</td>
                <td className="px-4 py-3 text-center">12-18 meses</td>
                <td className="px-4 py-3 text-center">9-12 meses</td>
                <td className="px-4 py-3 text-center">9-12 meses</td>
                <td className="px-4 py-3 text-center">9-12 meses</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">Producto diferencial</td>
                <td className="px-4 py-3 text-center text-blue-700 font-semibold">
                  Fondos tokenizados, marketplaces secundarios, agentes autónomos
                </td>
                <td className="px-4 py-3 text-center">Venta cruzada de productos tradicionales</td>
                <td className="px-4 py-3 text-center">Servicios wealth management estandarizados</td>
                <td className="px-4 py-3 text-center">Red de RIAs independientes</td>
                <td className="px-4 py-3 text-center">Consolidación tradicional de UHNW</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="px-4 py-3 font-semibold text-slate-900">AUM promedio por target</td>
                <td className="px-4 py-3 text-center text-blue-700 font-semibold">$145M</td>
                <td className="px-4 py-3 text-center">$1B+</td>
                <td className="px-4 py-3 text-center">$650M</td>
                <td className="px-4 py-3 text-center">$550M</td>
                <td className="px-4 py-3 text-center">$700M</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-900">Salida / valoración</td>
                <td className="px-4 py-3 text-center text-blue-700 font-semibold">
                  8-10× comisiones post-IA + opcionalidad tokenizada
                </td>
                <td className="px-4 py-3 text-center">11-12× EBITDA (venta a KKR 2023)</td>
                <td className="px-4 py-3 text-center">8-10× EBITDA (ventas parciales)</td>
                <td className="px-4 py-3 text-center">Múltiplos privados 8×</td>
                <td className="px-4 py-3 text-center">6-8× EBITDA</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-blue-200 bg-blue-50 p-6">
          <div className="text-sm uppercase tracking-wide text-blue-700 font-semibold mb-3">
            Ventajas defensibles de Mira Convergence
          </div>
          <ul className="space-y-3 text-base text-blue-900">
            <li>• Playbook propietario de IA + Web3 reduce 70% el tiempo de integración versus roll-ups tradicionales.</li>
            <li>• Tokenización nativa: capacidad de lanzar participaciones digitales en 30 días con gobernanza regulada.</li>
            <li>• Sinergias de distribución entre targets vía marketplaces Web3 y agentes autónomos.</li>
            <li>• Estructura de costos compartida (compliance, data, producto) que eleva márgenes EBITDA a &gt;45%.</li>
          </ul>
        </div>
        <div className="border border-slate-200 p-6">
          <div className="text-sm uppercase tracking-wide text-slate-600 font-semibold mb-3">
            Barreras de entrada (moat 18-36 meses)
          </div>
          <ul className="space-y-3 text-base text-slate-700">
            <li>• Identidad programable y compliance automatizado con historial certificado para cada target.</li>
            <li>• Propiedad intelectual en modelos de IA y colecciones de datos unificados.</li>
            <li>• Relaciones regulatorias y bancarias establecidas en EE. UU., Suiza y Luxemburgo.</li>
            <li>• Track record tokenizado: métricas on-chain verificables que facilitan auditorías y levantamiento de capital.</li>
          </ul>
        </div>
      </div>
      <div className="text-sm text-slate-500">
        Fuentes: Mercer Capital RIA Valuation Insights Q2 2024; McKinsey RIA Roll-Up Playbook 2024; Cornerstone Research Asset
        Management M&amp;A 2024; datos internos MiraLabs.
      </div>
    </div>
  )
};
