import { Building2, Briefcase, Lock, ArrowLeftRight } from 'lucide-react';
import type { SlideDefinition } from '../types/slides';

export const Slide08PlatformBusinessModel: SlideDefinition = {
  type: 'content',
  title: 'Modelo de negocio plataforma',
  subtitle: 'Capas de monetización activadas tras la modernización IA + Web3',
  content: (
    <div className="space-y-6 text-sm md:text-base">
      <div className="border border-blue-200 bg-blue-50 p-4">
        <div className="text-sm uppercase tracking-wide text-blue-700 font-semibold mb-1">
          Opcionalidad de ingresos
        </div>
        <p className="text-base text-blue-900 leading-relaxed">
          Las proyecciones base consideran únicamente comisiones de gestión y performance. Al migrar los activos al stack
          MiraLabs, incorporamos nuevas fuentes de ingresos: fees de tokenización, marketplaces secundarios, servicios de
          advisory e incluso licencias de tecnología para terceros gestores. Estas líneas comienzan a escalar en el año 2 y
  duplican el margen estructural del portafolio.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <div className="border border-slate-200 p-4 bg-slate-50 space-y-3">
          <div className="flex items-center gap-3 mb-4">
            <Building2 className="text-blue-600" size={24} />
            <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Gestión core + IA</h3>
          </div>
          <ul className="space-y-2 text-base text-slate-700 leading-relaxed">
            <li><span className="font-semibold">Modelo:</span> 1% mgmt + 10% performance; IA duplica yield (7%→14%).</li>
            <li><span className="font-semibold">Run-rate:</span> US$19.7M → US$27.8M en comisiones.</li>
            <li><span className="font-semibold">Objetivo:</span> Retener &gt;92% del AUM y ejecutar upsell a productos tokenizados.</li>
          </ul>
        </div>

        <div className="border border-slate-200 p-4 space-y-3">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="text-purple-600" size={24} />
            <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Servicios de plataforma (año 2+)</h3>
          </div>
          <ul className="space-y-2 text-base text-slate-700 leading-relaxed">
            <li><span className="font-semibold">Modelo:</span> 30-40 bps fee sobre activos tokenizados + 0.5% comisión de emisión.</li>
            <li><span className="font-semibold">Capacidad:</span> 400+ compartimentos CSSF; 12 gestores externos en pipeline.</li>
            <li><span className="font-semibold">Meta 2027:</span> US$6M (≈15% de ingresos totales) con márgenes &gt;70%.</li>
          </ul>
        </div>

        <div className="border border-slate-200 p-4 space-y-3">
          <div className="flex items-center gap-3 mb-4">
            <Lock className="text-green-600" size={24} />
            <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Advisory &amp; integración</h3>
          </div>
          <ul className="space-y-2 text-base text-slate-700 leading-relaxed">
            <li><span className="font-semibold">Modelo:</span> Paquetes de modernización US$75-150K + retainer mensual US$5-8K.</li>
            <li><span className="font-semibold">Clientes:</span> Family offices, bancos boutique y gestores latinoamericanos.</li>
            <li><span className="font-semibold">Rol:</span> Monetiza know-how y alimenta el funnel de futuras adquisiciones.</li>
          </ul>
        </div>

        <div className="border border-slate-200 p-4 space-y-3">
          <div className="flex items-center gap-3 mb-4">
            <ArrowLeftRight className="text-orange-600" size={24} />
            <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Tokenización &amp; mercados</h3>
          </div>
          <ul className="space-y-2 text-base text-slate-700 leading-relaxed">
            <li><span className="font-semibold">Estrategia:</span> Fondos, crédito y activos reales tokenizados con liquidez 24/7.</li>
            <li><span className="font-semibold">Ingresos:</span> 1% fee sobre AUM tokenizado + 0.25% por transacción secundaria.</li>
            <li><span className="font-semibold">Ruta:</span> Marketplace autorizado (MiCA/FINMA) con potencial spin-off de MiraOS.</li>
          </ul>
        </div>
      </div>

      <div className="border border-slate-200">
        <div className="bg-slate-50 p-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Hoja de ruta comercial</h3>
        </div>
        <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-4 text-base text-slate-700 leading-relaxed">
          <div>
            <div className="font-semibold text-slate-900 mb-1">Hitos</div>
            <ul className="space-y-1.5">
              <li>• Q3 2026: 3 compartimentos tokenizados (&gt;US$10M) en producción.</li>
              <li>• Q4 2026: Primer gestor externo on-boarded bajo revenue-share.</li>
              <li>• Q1 2027: Marketplace secundario con reporting on-chain auditado.</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-1">KPIs</div>
            <ul className="space-y-1.5">
              <li>• 70% adopción de productos tokenizados entre clientes prioritarios.</li>
              <li>• Fees de plataforma ≥15% de ingresos totales año 3.</li>
              <li>• Ciclo de lanzamiento &lt;6 semanas por producto digital.</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-1">Dependencias</div>
            <ul className="space-y-1.5">
              <li>• Aprobaciones FINMA/MiCA y consentimientos bancarios.</li>
              <li>• Alianzas de liquidez con custodios, CEX y DEX.</li>
              <li>• Certificación SOC2/ISO para MiraOS y marketplaces.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border border-slate-200">
        <div className="bg-slate-50 p-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Riesgos &amp; mitigación</h3>
        </div>
        <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-4 text-base text-slate-700 leading-relaxed">
          <div>
            <div className="font-semibold text-slate-900 mb-1">Adopción de clientes</div>
            <p>Mitigación: Pilotos con rebates temporales, agentes de onboarding dedicados y reporting unificado.</p>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-1">Complejidad operativa</div>
            <p>Mitigación: Librerías legales estándar, proveedores preaprobados y automatización en MiraOS antes de escalar.</p>
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-500">
        Cronograma y magnitud de estas líneas dependen de autorizaciones regulatorias, desempeño de pilotos y asignación de
        capital. Cifras sujetas a ajuste tras due diligence.
      </p>
      <p className="text-sm text-slate-500">
        Fuentes: Proyecciones internas MiraLabs; CSSF Umbrella Guidance 2024; Mercer Capital y Deloitte (Future of RIAs 2025).
      </p>
    </div>
  )
};
