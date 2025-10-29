import type { SlideDefinition } from '../types/slides';

export const Slide11CommunityPartnerships: SlideDefinition = {
  type: 'content',
  title: 'Alianzas & ecosistema',
  subtitle: 'Red de partners que impulsa adquisiciones, tokenización y distribución global',
  content: (
    <div className="space-y-8 text-sm md:text-base">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-slate-200 p-6 bg-gradient-to-br from-blue-50 to-white rounded-lg">
          <h3 className="text-lg font-semibold text-slate-900 mb-3">Relación con targets y clientes</h3>
          <ul className="space-y-3 text-slate-700">
            <li>
              <span className="font-semibold text-blue-900">8 objetivos en LOI:</span> RIAs, gestores privados y plataformas Web2
              en EE. UU., Suiza, España y México (US$1.158B AUM).
            </li>
            <li>
              <span className="font-semibold text-blue-900">12 oportunidades adicionales:</span> Pipeline para fase 2 (US$1.8B AUM) con
              cartas de intención respaldadas por Mercer Capital y asesores locales.
            </li>
            <li>
              <span className="font-semibold text-blue-900">Programa de co-creación:</span> Foros trimestrales con clientes clave para
              diseñar productos tokenizados y marketplaces personalizados.
            </li>
          </ul>
        </div>
        <div className="border border-slate-200 p-6 bg-gradient-to-br from-purple-50 to-white rounded-lg">
          <h3 className="text-lg font-semibold text-slate-900 mb-3">Socios estratégicos</h3>
          <ul className="space-y-3 text-slate-700">
            <li>
              <span className="font-semibold text-purple-900">Compliance &amp; riesgo:</span> Big4 (auditoría), legal (White &amp; Case,
              Cuatrecasas), RegTech (Alyne) para automatizar controles.
            </li>
            <li>
              <span className="font-semibold text-purple-900">Infraestructura:</span> Custodios Tier-1 (LGT, VP Bank), proveedores de datos
              (Bloomberg, Kaiko) y nodos Web3 (Chainstack).
            </li>
            <li>
              <span className="font-semibold text-purple-900">Distribución:</span> Bancos privados, plataformas wealth digitales y
              alianzas con asociaciones regionales (AMIB, AIFI, Swiss Fintech).
            </li>
          </ul>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Mapa de colaboración</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-slate-700">
          <div className="bg-emerald-50 border border-emerald-100 rounded p-4">
            <div className="text-sm uppercase tracking-wide text-emerald-700 font-semibold mb-2">Integración</div>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Squads compartidos con proveedores de IA (Cohere, OpenAI Enterprise).</li>
              <li>Laboratorios de tokenización con aval de reguladores (FINMA sandbox, CNBV).</li>
            </ul>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded p-4">
            <div className="text-sm uppercase tracking-wide text-blue-700 font-semibold mb-2">Mercados &amp; liquidez</div>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Acuerdos con CEX (Coinbase Institutional, Bitstamp) y DEX (Polygon, Solana) para listar activos.</li>
              <li>Alianzas con cámaras de compensación para settlement instantáneo.</li>
            </ul>
          </div>
          <div className="bg-purple-50 border border-purple-100 rounded p-4">
            <div className="text-sm uppercase tracking-wide text-purple-700 font-semibold mb-2">Crecimiento</div>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Programas conjuntos con incubadoras Web3 y hubs FinTech (Station F, Zurich Fintech Day).</li>
              <li>Co-marketing con fondos de venture/PE interesados en digitalización de carteras.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-light mb-1">8</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">Targets firmados</div>
          </div>
          <div>
            <div className="text-2xl font-light mb-1">$1.158B</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">AUM agregado</div>
          </div>
          <div>
            <div className="text-2xl font-light mb-1">12</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">Deals en pipeline</div>
          </div>
          <div>
            <div className="text-2xl font-light mb-1">60+</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">Países en red de distribución</div>
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg p-6">
        <h4 className="text-base font-semibold text-slate-900 mb-3">Activación comunitaria</h4>
        <ul className="space-y-2 text-slate-700">
          <li>• Academia MiraLabs: capacitación en tokenización para asesores y clientes institucionales.</li>
          <li>• Programa de embajadores en LatAm y Europa para acelerar adopción de productos IA/Web3.</li>
          <li>• Publicación de research trimestral con Mercer Capital y Cornerstone sobre valuaciones post-digitalización.</li>
        </ul>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-5 rounded-r">
        <div className="font-semibold text-blue-900 mb-1">Propuesta de ecosistema</div>
        <p className="text-sm text-slate-700">
          Al combinar M&amp;A disciplinado, tecnología propietaria y socios regulados, creamos una red que acelera la modernización
          de gestores Web1/Web2. Esto fortalece la retención de AUM, habilita nuevos ingresos y posiciona a Mira Convergence como
          el hub para tokenización institucional.
        </p>
      </div>

      <div className="text-sm text-slate-500">
        Fuentes: Pipeline interno MiraLabs (octubre 2025); cartas de intención con socios bancarios/regulatorios; benchmarks Mercer
        Capital y Deloitte 2025.
      </div>
    </div>
  )
};
