import type { SlideDefinition } from '../types/slides';

export const Slide05InstitutionalInfrastructure: SlideDefinition = {
  type: 'content',
  title: 'Infraestructura regulatoria',
  subtitle: 'Licencias en EE. UU., Suiza y Luxemburgo para escalar IA + Web3 con confianza institucional',
  content: (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm md:text-base">
        <div className="border border-slate-200">
          <div className="bg-slate-900 text-white p-4">
            <h3 className="text-base font-semibold uppercase tracking-wide">RIA estadounidense</h3>
            <div className="text-sm text-slate-400 mt-1">SEC / estados clave</div>
          </div>
          <div className="p-6 space-y-4 text-slate-700">
            <ul className="space-y-2">
              <li>• RIA registradas con historial de auditorías SOC1/SOC2 y políticas fiduciarias consolidadas.</li>
              <li>• Permite mantener contratos 1% mgmt + 10% performance; high-water mark integrado.</li>
              <li>• Bases de datos de clientes y reporting listos para ingestión en MiraOS.</li>
            </ul>
            <div className="text-sm text-slate-500">
              Replicar licencias desde cero toma 12-18 meses y requiere US$2-3M en gastos legales/compliance.
            </div>
          </div>
        </div>

        <div className="border border-slate-200">
          <div className="bg-slate-900 text-white p-4">
            <h3 className="text-base font-semibold uppercase tracking-wide">Gestor suizo digital</h3>
            <div className="text-sm text-slate-400 mt-1">FINMA (FinIA Art. 17)</div>
          </div>
          <div className="p-6 space-y-4 text-slate-700">
            <ul className="space-y-2">
              <li>• Licencia FINMA vigente con SRO para AML/KYC y relaciones bancarias Tier-1 (LGT, VP Bank, Julius Bär).</li>
              <li>• Permite emitir mandatos tokenizados y operar marketplaces secundarios en cumplimiento suizo.</li>
              <li>• Transfiere track record auditado (~CHF 480M históricos administrados) y manuales operativos aprobados.</li>
            </ul>
            <div className="text-sm text-slate-500">
              Los nuevos solicitantes demoran 18-36 meses con tasa de aprobación &lt;10% (fuente: FINMA 2024).
            </div>
          </div>
        </div>

        <div className="border border-slate-200">
          <div className="bg-slate-900 text-white p-4">
            <h3 className="text-base font-semibold uppercase tracking-wide">Umbrella luxemburgués</h3>
            <div className="text-sm text-slate-400 mt-1">CSSF (AIFMD/UCITS compatible)</div>
          </div>
          <div className="p-6 space-y-4 text-slate-700">
            <ul className="space-y-2">
              <li>• Compartimentos segregados para lanzar fondos tokenizados, notas estructuradas y vehículos de crédito.</li>
              <li>• Administrador, auditor y depositario aprobados reducen lanzamiento de compartimentos a 6-8 semanas.</li>
              <li>• Puentea recaudación en EU (AIFMD), EE. UU. (Reg D 506c) y MENA (PP) sin rediseñar compliance.</li>
            </ul>
            <div className="text-sm text-slate-500">
              Incluir plataformas externas genera fee de plataforma del 0.35-0.75% del AUM (opcionalidad año 2+).
            </div>
          </div>
        </div>
      </div>

      <div className="border border-slate-200">
        <div className="bg-slate-50 p-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Ventajas combinadas</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-base text-slate-700">
          <div>
            <div className="font-semibold text-slate-900 mb-2">Speed-to-market</div>
            <p>
              Operamos desde el día 1 en tres jurisdicciones con capacidad para emitir productos IA + Web3 y captar capital
              institucional sin esperas regulatorias.
            </p>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-2">Confianza regulatoria</div>
            <p>
              Auditorías independientes, manuales AML/KYC y sistemas de riesgo heredados reducen fricción en due diligence y
              maximizan retención de AUM durante la transición.
            </p>
          </div>
          <div>
            <div className="font-semibold text-slate-900 mb-2">Opcionalidad de plataforma</div>
            <p>
              El umbrella luxemburgués permite monetizar terceros mediante fees de infraestructura sin incrementar riesgo
              operativo, creando ingresos recurrentes adicionales.
            </p>
          </div>
        </div>
      </div>

      <div className="border border-slate-200">
        <div className="bg-slate-50 p-4 border-b border-slate-200">
          <h3 className="text-base font-semibold uppercase tracking-wide text-slate-900">Tecnología: MiraOS</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-light text-slate-900 mb-2">120 d</div>
              <div className="text-sm text-slate-600 uppercase tracking-wide">Tiempo integración</div>
              <div className="text-sm text-slate-500 mt-2">Plantillas modulares, APIs y agentes para automatizar middle/back office.</div>
            </div>
            <div>
              <div className="text-3xl font-light text-slate-900 mb-2">99.99%</div>
              <div className="text-sm text-slate-600 uppercase tracking-wide">Disponibilidad</div>
              <div className="text-sm text-slate-500 mt-2">Infraestructura redundante con monitoreo en tiempo real y alertas de cumplimiento.</div>
            </div>
            <div>
              <div className="text-3xl font-light text-slate-900 mb-2">32+</div>
              <div className="text-sm text-slate-600 uppercase tracking-wide">Playbooks tokenizados</div>
              <div className="text-sm text-slate-500 mt-2">Fondos, productos estructurados y vehículos RWA listos para desplegar.</div>
            </div>
            <div>
              <div className="text-3xl font-light text-slate-900 mb-2">24/7</div>
              <div className="text-sm text-slate-600 uppercase tracking-wide">Operación global</div>
              <div className="text-sm text-slate-500 mt-2">Soporte en tres zonas horarias y orquestación automática de flujos.</div>
            </div>
          </div>
          <div className="text-sm text-slate-500 mt-4">
            Los costos tecnológicos se alinean a performance (profit-share sobre incremento de fees). Capex inicial estimado
            por firma: US$1.8M (software, data, compliance, squads de integración).
          </div>
        </div>
      </div>

      <div className="text-sm text-slate-500">
        Fuentes: FINMA Annual Report 2024; CSSF Umbrella Fund Handbook 2024; Mercer Capital RIA Operations Benchmark 2024; datos
        internos MiraLabs.
      </div>
    </div>
  )
};
