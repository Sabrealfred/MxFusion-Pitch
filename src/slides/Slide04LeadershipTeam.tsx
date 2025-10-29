import type { SlideDefinition } from '../types/slides';

export const Slide04LeadershipTeam: SlideDefinition = {
  type: 'content',
  title: 'Equipo directivo',
  subtitle: 'Operadores de M&A, IA y finanzas con historial en escalamiento regulado',
  content: (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm md:text-base">
        <div className="border border-slate-200 p-6">
          <div className="flex items-start gap-4 mb-4 pb-4 border-b border-slate-200">
            <div className="w-16 h-16 bg-slate-900 text-white flex items-center justify-center text-xl font-light">
              GM
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">Gerardo Márquez</h3>
              <div className="text-sm text-slate-600 uppercase tracking-wide">Managing Partner &amp; Chief Deal Architect</div>
            </div>
          </div>
          <ul className="space-y-3 text-base text-slate-700">
            <li>
              <span className="font-semibold text-slate-900">Experiencia:</span> 12 años en M&amp;A de servicios financieros
              (PwC Deals, Grupo Bursátil Mexicano), 45 transacciones cerradas (&gt;US$5B EV).
            </li>
            <li>
              <span className="font-semibold text-slate-900">Especialidad:</span> Roll-ups de RIAs, due diligence operacional,
              estructuración de earn-outs y optimización fiscal transfronteriza.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Logros clave:</span> Integró 9 firmas wealth management en 24 meses
              para un private equity, elevando EBITDA combinado 2.7×.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Formación:</span> MBA (IE Business School), CFA Charterholder.
            </li>
          </ul>
        </div>

        <div className="border border-slate-200 p-6">
          <div className="flex items-start gap-4 mb-4 pb-4 border-b border-slate-200">
            <div className="w-16 h-16 bg-slate-900 text-white flex items-center justify-center text-xl font-light">
              JH
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">Jason Hutchinson</h3>
              <div className="text-sm text-slate-600 uppercase tracking-wide">Chief Integration &amp; AI Officer</div>
            </div>
          </div>
          <ul className="space-y-3 text-base text-slate-700">
            <li>
              <span className="font-semibold text-slate-900">Experiencia:</span> Gestor de portafolios en Sector Analysts (RIA,
              US$300M AUM), responsable de migrar data warehouses y modelos cuantitativos.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Especialidad:</span> Implementación de agentes autónomos, pipelines
              de datos y tokenización de mandatos, con foco en cumplimiento FINMA/SEC.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Logros clave:</span> Desplegó infraestructura de trading algorítmico
              sub-250ns y lideró integración de 3 plataformas wealth con IA generativa.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Formación:</span> B.S. Finance (University of Vermont), CAIA,
              reinstalación Series 7/65 en curso.
            </li>
          </ul>
        </div>

        <div className="border border-slate-200 p-6">
          <div className="flex items-start gap-4 mb-4 pb-4 border-b border-slate-200">
            <div className="w-16 h-16 bg-slate-900 text-white flex items-center justify-center text-xl font-light">
              NM
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">Natalie Mertz</h3>
              <div className="text-sm text-slate-600 uppercase tracking-wide">Chief Product &amp; Tokenization Officer</div>
            </div>
          </div>
          <ul className="space-y-3 text-base text-slate-700">
            <li>
              <span className="font-semibold text-slate-900">Experiencia:</span> Ex-Head of Product en Autonomys Labs (DePIN) y
              directora de digitalización en banco privado europeo (US$9B AUM).
            </li>
            <li>
              <span className="font-semibold text-slate-900">Especialidad:</span> Diseño de experiencias Web3 reguladas, issuance
              de activos tokenizados y marketplaces secundarios.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Logros clave:</span> Lanzó plataforma de notas estructuradas
              on-chain (TVL US$420M) y obtuvo licencias MiCA para distribución digital.
            </li>
            <li>
              <span className="font-semibold text-slate-900">Formación:</span> MSc Innovation &amp; Entrepreneurship (HEC Paris),
              certificación en tokenización (INSEAD).
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-6 rounded-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl font-light mb-1">US$6B+</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">Valor en deals ejecutados</div>
          </div>
          <div>
            <div className="text-2xl font-light mb-1">45%</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">Meta EBITDA post-integración</div>
          </div>
          <div>
            <div className="text-2xl font-light mb-1">9</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">Jurisdicciones reguladas operadas</div>
          </div>
          <div>
            <div className="text-2xl font-light mb-1">18</div>
            <div className="text-sm text-slate-400 uppercase tracking-wide">Años combinados en IA/Tokenización</div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h3 className="text-base font-semibold text-slate-900 mb-4 uppercase tracking-wide">Consejo asesor</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs md:text-sm">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded">
            <div className="font-semibold text-slate-900 mb-1">Ex socio de Mercer Capital</div>
            <p className="text-slate-600">
              Apoya en valoración de RIAs y estructuración de earn-outs vinculados a EBITDA y retención de AUM.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-4 rounded">
            <div className="font-semibold text-slate-900 mb-1">Ex directora de innovación FINMA</div>
            <p className="text-slate-600">
              Guía licencias cruzadas Suiza/Luxemburgo y requisitos de tokenización bajo MiCA.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 p-4 rounded">
            <div className="font-semibold text-slate-900 mb-1">Fundador DeFi Serie B</div>
            <p className="text-slate-600">
              Soporta la creación de mercados secundarios y tokenomics alineados a incentivos de LPs.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
};
