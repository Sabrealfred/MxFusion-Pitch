import { CheckCircle } from 'lucide-react';
import type { SlideDefinition } from '../types/slides';

export const Slide09TechnologyMarketSolution: SlideDefinition = {
  type: 'content',
  title: 'Tecnología & solución de mercado',
  subtitle: 'MiraOS transforma operaciones Web1/Web2 en rails IA + Web3 auditables',
  content: (
    <div className="space-y-8 text-sm md:text-base">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-slate-200 p-6 bg-red-50">
          <h3 className="text-base font-semibold uppercase tracking-wide text-red-900 mb-3">
            Ineficiencias actuales (targets)
          </h3>
          <ul className="space-y-3 text-base text-slate-700">
            <li>
              <span className="font-semibold text-red-800">Procesos manuales:</span> Onboarding y reconciliaciones toman 3-5 días;
              40% del personal orientado a operaciones repetitivas.
            </li>
            <li>
              <span className="font-semibold text-red-800">Fragmentación tecnológica:</span> Sistemas desconectados (CRM, core
              banking, portales) sin APIs, dificultan tokenización y reporting en tiempo real.
            </li>
            <li>
              <span className="font-semibold text-red-800">Barreras regulatorias:</span> Falta de trazabilidad y controles
              automatizados limita el lanzamiento de productos digitales y mercados secundarios.
            </li>
          </ul>
        </div>
        <div className="border border-slate-200 p-6 bg-green-50">
          <h3 className="text-base font-semibold uppercase tracking-wide text-green-900 mb-3">Solución MiraLabs</h3>
          <ul className="space-y-3 text-base text-slate-700">
            <li>
              <span className="font-semibold text-green-800">MiraOS:</span> Capa de servicios que sincroniza datos, agentes IA y
              smart contracts regulados. API-first, compliance embebido.
            </li>
            <li>
              <span className="font-semibold text-green-800">Tokenización plug &amp; play:</span> Plantillas para fondos, crédito y RWAs
              con gobernanza MiCA/FINMA, interoperable con custodios Tier-1.
            </li>
            <li>
              <span className="font-semibold text-green-800">Marketplace secundario:</span> Liquidez 24/7, seguimiento en cadena y
              reporting financiero automatizado para allocators institucionales.
            </li>
          </ul>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg overflow-hidden">
        <div className="bg-slate-900 text-white p-4">
          <h3 className="text-base font-semibold uppercase tracking-wide">Componentes clave de MiraOS</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-base text-slate-700">
          <div>
            <div className="text-sm uppercase tracking-wide text-slate-500 mb-2">Capa de IA operativa</div>
            <ul className="space-y-2">
              <li>• Agentes autónomos para KYC, reconciliaciones y monitoreo de riesgos.</li>
              <li>• Motor de recomendación que personaliza productos tokenizados.</li>
              <li>• Dashboards en tiempo real con métricas on-chain/off-chain auditables.</li>
            </ul>
          </div>
          <div>
            <div className="text-sm uppercase tracking-wide text-slate-500 mb-2">Capa Web3 regulada</div>
            <ul className="space-y-2">
              <li>• Smart contracts auditados, compatibles con MiCA y exámenes FINMA.</li>
              <li>• Identidad programable (verifiable credentials) y cumplimiento automatizado.</li>
              <li>• Integración con custodios (LGT, VP Bank) y nodos propios para transparencia.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg overflow-hidden">
        <div className="bg-slate-50 p-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Hoja de ruta técnica</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm md:text-base text-slate-700">
          <div>
            <div className="font-semibold text-slate-900 mb-1">Fase 1 · 0-6 meses</div>
            <ul className="space-y-1">
              <li>• Data lake unificado + digital twin de cada target.</li>
              <li>• Implementación de agentes KYC y reporting automatizado.</li>
              <li>• Integración con custodios y core banking.</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-1">Fase 2 · 6-12 meses</div>
            <ul className="space-y-1">
              <li>• Lanzamiento de productos tokenizados (fondos, crédito, RWA).</li>
              <li>• Marketplace secundario con liquidez programada.</li>
              <li>• Certificación SOC2 + auditoría externa SMART/AML.</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-1">Fase 3 · 12-24 meses</div>
            <ul className="space-y-1">
              <li>• Licenciamiento de MiraOS a terceros.</li>
              <li>• Integración cross-border (LatAm, MENA) vía compartimentos.</li>
              <li>• Posible carve-out de TechCo como SaaS regulado.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border border-slate-200 rounded-lg overflow-hidden">
        <div className="bg-slate-50 p-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Segmentos objetivo</h3>
        </div>
        <div className="p-6 space-y-4 text-base text-slate-700">
          <div className="flex gap-3">
            <CheckCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={18} />
            <div>
              <span className="font-semibold">RIAs y bancos privados:</span> Requieren rails digitales sin invertir decenas de millones en
              infraestructura.
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={18} />
            <div>
              <span className="font-semibold">Family offices y wealth managers latam:</span> Buscan tokenizar créditos y activos reales con
              gobernanza suiza/europea.
            </div>
          </div>
          <div className="flex gap-3">
            <CheckCircle className="text-blue-600 flex-shrink-0 mt-0.5" size={18} />
            <div>
              <span className="font-semibold">Gestores digitales nativos:</span> Quieren acceder a clientes TradFi via wrappers regulados y
              marketplaces confiables.
            </div>
          </div>
        </div>
      </div>

      <div className="text-sm text-slate-500">
        Roadmap sujeto a aprobaciones regulatorias y cronograma de integración de cada target. Detalles técnicos ampliados
        disponibles bajo NDA (incluye auditorías de código y certificaciones).
      </div>
      <div className="text-sm text-slate-500">
        Fuentes: Documentación interna MiraLabs; benchmarks Deloitte IA Ops 2025; informes Mercer Capital RIA Tech 2024.
      </div>
    </div>
  )
};
