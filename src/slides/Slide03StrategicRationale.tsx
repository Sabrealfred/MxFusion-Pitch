import type { SlideDefinition } from '../types/slides';

export const Slide03StrategicRationale: SlideDefinition = {
  type: 'content',
  title: 'Tesis estratégica',
  subtitle: 'Comprar plataformas Web1/Web2 con AUM y migrarlas al stack MiraLabs para liberar valor',
  content: (
    <div className="space-y-8">
      <div className="bg-slate-50 p-8 border-l-4 border-blue-600 text-base">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">El juego</h3>
        <p className="text-base text-slate-700 leading-relaxed">
          Cerramos 8 adquisiciones de gestores y marketplaces Web1/Web2 con US$1.158B en AUM conjunto pagando menos de
          US$25M (&lt;2.2% del AUM). Con el framework de MiraLabs automatizamos middle/back office con IA, tokenizamos
          productos core y habilitamos distribución Web3 regulada, elevando el rendimiento de 7% a 14% y duplicando el valor
          de la plataforma.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm md:text-base">
        <div className="border border-slate-200 p-6">
          <div className="text-base font-semibold uppercase tracking-wide text-blue-600 mb-4">Economía de adquisición</div>
          <div className="space-y-3 text-slate-700">
            <p className="text-2xl font-light text-slate-900 mb-2">$24.6M</p>
            <p>Precio total estimado (cash + earn-out) para absorber 8 firmas reguladas con EBITDA positivo.</p>
            <ul className="space-y-1 pt-3 border-t border-slate-200 text-sm">
              <li>• Múltiplo promedio 3.1× EBITDA, 2.2% del AUM.</li>
              <li>• Contratos existentes de gestión 1% + performance 10%.</li>
              <li>• Plantilla combinada 92 FTE con métricas de retención &gt;85%.</li>
            </ul>
          </div>
        </div>
        <div className="border border-slate-200 p-6">
          <div className="text-base font-semibold uppercase tracking-wide text-green-600 mb-4">Modernización IA + Web3</div>
          <div className="space-y-3 text-slate-700">
            <p className="text-2xl font-light text-slate-900 mb-2">120 días</p>
            <p>Playbook de integración: identidad programable, automatización con agentes, tokenización y reporting en cadena.</p>
            <ul className="space-y-1 pt-3 border-t border-slate-200 text-sm">
              <li>• APIs de MiraLabs OS para onboarding y cumplimiento KYC/AML.</li>
              <li>• Motor de recomendación de IA para upsell y personalización.</li>
              <li>• Modelos tokenizados (fondos, notas estructuradas, activos reales).</li>
            </ul>
          </div>
        </div>
        <div className="border border-slate-200 p-6">
          <div className="text-base font-semibold uppercase tracking-wide text-purple-600 mb-4">Escala y salida</div>
          <div className="space-y-3 text-slate-700">
            <p className="text-2xl font-light text-slate-900 mb-2">US$220-280M</p>
            <p>Valoración objetivo post-integración basada en flujos de comisiones (multiplicador 8-10×).</p>
            <ul className="space-y-1 pt-3 border-t border-slate-200 text-sm">
              <li>• Cross-sell tokenizado y mercados secundarios propios.</li>
              <li>• Posible carve-out o IPO de plataforma digital en 36-48 meses.</li>
              <li>• Pipeline adicional (12 deals) para llegar a US$3B AUM.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-slate-200 bg-white p-6">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900 mb-3">Escenarios de valor</h4>
          <div className="overflow-x-auto">
            <table className="min-w-[520px] w-full text-sm md:text-base text-slate-700">
              <thead className="bg-slate-50 text-slate-600 uppercase tracking-wide text-xs">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Métrica</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-900">Status quo (7%)</th>
                  <th className="px-4 py-3 text-center font-semibold text-blue-700">MiraLabs (14%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-3 font-semibold">Comisión de gestión 1%</td>
                  <td className="px-4 py-3 text-center">$11.58M</td>
                  <td className="px-4 py-3 text-center">$11.58M</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Performance fee 10%</td>
                  <td className="px-4 py-3 text-center">$8.11M</td>
                  <td className="px-4 py-3 text-center">$16.21M</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Comisiones totales</td>
                  <td className="px-4 py-3 text-center">$19.69M</td>
                  <td className="px-4 py-3 text-center">$27.79M</td>
                </tr>
                <tr className="bg-blue-50">
                  <td className="px-4 py-3 font-semibold text-slate-900">Valoración (8-10×)</td>
                  <td className="px-4 py-3 text-center">$157-197M</td>
                  <td className="px-4 py-3 text-center text-blue-700">$222-278M</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold">Payback sobre precio de compra</td>
                  <td className="px-4 py-3 text-center">1.3 años</td>
                  <td className="px-4 py-3 text-center text-blue-700">0.9 años</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="text-xs md:text-sm text-slate-500 mt-3">
            Supuestos: AUM estable (US$1.158B), estructura 1% mgmt + 10% performance, múltiplos 8-10× (Cornerstone Research,
            Mercer Capital 2024). No se garantiza el rendimiento ni los múltiplos.
          </div>
        </div>
        <div className="border border-slate-200 p-6">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-900 mb-3">Construir vs adquirir</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm md:text-base text-slate-700">
            <div className="bg-red-50 border border-red-200 p-4 rounded-md">
              <div className="text-red-700 font-semibold uppercase text-xs tracking-wide mb-2">Construcción orgánica</div>
              <ul className="space-y-2">
                <li>• 18-24 m: licencias y aprobaciones.</li>
                <li>• 12-18 m: levantar US$1B AUM.</li>
                <li>• Inversión inicial US$35-40M.</li>
                <li>• Sin track record digital.</li>
              </ul>
            </div>
            <div className="bg-green-50 border border-green-200 p-4 rounded-md">
              <div className="text-green-700 font-semibold uppercase text-xs tracking-wide mb-2">Vía adquisición Mira</div>
              <ul className="space-y-2">
                <li>• 60-90 días: cierre y transición regulatoria.</li>
                <li>• Day 1: ingresos recurrentes.</li>
                <li>• Capex total &lt;US$25M.</li>
                <li>• Playbook de IA + Web3 probado.</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 text-sm text-slate-600">
            Cada integración se ejecuta en oleadas de 120 días usando squads de producto compartidos, reduciendo CAPEX por
            firma a US$1.8M en promedio (software + compliance + equipo).
          </div>
        </div>
      </div>
    </div>
  )
};
