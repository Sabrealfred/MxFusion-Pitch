import type { SlideDefinition } from '../types/slides';

export const Slide02MarketOpportunity: SlideDefinition = {
  type: 'content',
  title: 'Oportunidad de mercado',
  subtitle: 'Modernizar gestores tradicionales con IA + tokenización para capturar flujos en cadena',
  content: (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm md:text-base">
        <div className="border border-slate-200 h-full">
          <div className="bg-slate-50 border-b border-slate-200 p-4">
            <div className="text-sm font-semibold uppercase tracking-wide text-slate-600">TAM → SAM → SOM</div>
            <div className="text-base text-slate-500">Mercado total hasta el objetivo ejecutable de Mira Convergence (H3)</div>
          </div>
          <div className="p-6 space-y-6">
            <div className="relative">
              <div className="bg-slate-900 text-white rounded-md px-4 py-3">
                <div className="text-sm uppercase tracking-wide text-slate-300 mb-1">TAM</div>
                <div className="text-2xl font-light">$32T+</div>
                <div className="text-sm text-slate-300">Wealth administrado global en plataformas Web1/Web2 legadas*</div>
              </div>
              <div className="bg-slate-800 text-white rounded-md px-4 py-3 mt-4 ml-6">
                <div className="text-sm uppercase tracking-wide text-slate-300 mb-1">SAM</div>
                <div className="text-xl font-light">$1.8T</div>
                <div className="text-sm text-slate-300">RIAs y gestores independientes en EE. UU./EU con carteras híbridas líquido/alternativo</div>
              </div>
              <div className="bg-blue-600 text-white rounded-md px-4 py-3 mt-4 ml-12">
                <div className="text-sm uppercase tracking-wide text-blue-200 mb-1">SOM</div>
                <div className="text-lg font-medium">$3.4B</div>
                <div className="text-sm text-blue-100">
                  Cartera inicial de deals (8 objetivos) + pipeline de seguimiento (12 firmas) para 36 meses
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-slate-50 border border-slate-200 p-4">
                <div className="text-2xl font-light text-slate-900 mb-1">68%</div>
                <div className="text-sm uppercase tracking-wide text-slate-500">RIA que priorizan IA/automatización 2025*</div>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4">
                <div className="text-2xl font-light text-slate-900 mb-1">9-12 m</div>
                <div className="text-sm uppercase tracking-wide text-slate-500">
                  Tiempo medio para migrar a modelos digitales sin playbook
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4">
                <div className="text-2xl font-light text-slate-900 mb-1">2.3×</div>
                <div className="text-sm uppercase tracking-wide text-slate-500">Múltiplo medio pagado por roll-ups legacy sin modernización</div>
              </div>
            </div>
          </div>
        </div>
        <div className="border border-slate-200 h-full">
          <div className="bg-slate-50 border-b border-slate-200 p-4">
            <div className="text-sm font-semibold uppercase tracking-wide text-slate-600">
              Institutional Demand Drivers
            </div>
            <div className="text-base text-slate-500">
              Catalizadores que impulsan la migración hacia gestores con rails programables
            </div>
          </div>
          <div className="p-6 space-y-6">
            <div className="space-y-4 text-base text-slate-700">
              <div>
                <div className="text-sm uppercase tracking-wide text-slate-500 mb-1">Compresión de fees</div>
                <p>
                  Las firmas Web1/Web2 sufren erosión de márgenes (&lt;20% EBITDA) por operaciones manuales. Automatizar
                  middle/back office con IA genera ahorros de 25-35% en costos operativos.
                </p>
              </div>
              <div>
                <div className="text-sm uppercase tracking-wide text-slate-500 mb-1">Tokenización como demanda de clientes</div>
                <p>
                  Family offices piden acceso a activos fraccionados, mercados secundarios y reporting en tiempo real; solo
                  12% de RIAs tienen la infraestructura para ofrecerlo.
                </p>
              </div>
              <div>
                <div className="text-sm uppercase tracking-wide text-slate-500 mb-1">Sensibilidad al compliance</div>
                <p>
                  Reguladores (SEC/MiCA) exigen trazabilidad y gobernanza de datos. El stack de MiraLabs integra KYC/AML on-chain
                  y auditoría automatizada, reduciendo riesgos de adquisición.
                </p>
              </div>
              <div>
                <div className="text-sm uppercase tracking-wide text-slate-500 mb-1">Mercado fragmentado</div>
                <p>
                  2,400+ firmas sub-US$300M AUM operan sin capacidad de inversión en IA. Comprarlas por debajo de 3× EBITDA y
                  escalar sobre una OS común crea alfa estructural.
                </p>
              </div>
            </div>
            <div className="border border-blue-100 bg-blue-50 p-4">
              <div className="text-sm uppercase tracking-wide text-blue-600 mb-1">Ventaja de ejecución</div>
              <p className="text-base text-blue-900">
                Aplicamos el stack MiraLabs (identidad programable, automatización con agentes, tokenización regulada) en 120
                días por firma, acelerando ingresos digitalizados mientras capturamos sinergias de costos.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="text-sm text-slate-500">
        Fuentes: *BCG Global Wealth 2024; Deloitte Future of RIAs 2025; Mercer Capital RIA Valuation Insights Q2 2024; Cornerstone
        Research Asset Management M&amp;A Review 2024.
      </div>
    </div>
  )
};
