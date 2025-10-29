import { CheckCircle } from 'lucide-react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import type { SlideDefinition } from '../types/slides';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const Slide02ExecutiveSummary: SlideDefinition = {
  type: 'content',
  title: 'La oportunidad',
  subtitle: 'Roll-up de gestores legacy → plataforma IA + Web3 con ingresos desde el día uno',
  content: (
    <div className="space-y-8">
      <motion.div
        className="grid grid-cols-4 gap-8"
        variants={staggerContainer}
        initial="hidden"
        animate="show"
      >
        <motion.div
          variants={fadeInUp}
          className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 border-l-4 border-blue-600 rounded-r-lg"
        >
          <div className="text-4xl font-light text-blue-900 mb-3">
            $<CountUp end={1158} duration={1.5} />M
          </div>
          <div className="text-sm font-semibold uppercase tracking-wider text-blue-700">AUM agregado firmado (8 objetivos)</div>
        </motion.div>
        <motion.div
          variants={fadeInUp}
          className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 border-l-4 border-green-600 rounded-r-lg"
        >
          <div className="text-4xl font-light text-green-900 mb-3">
            &lt;$<CountUp end={25} duration={1.5} />M
          </div>
          <div className="text-sm font-semibold uppercase tracking-wider text-green-700">Capex total para comprar e integrar</div>
        </motion.div>
        <motion.div
          variants={fadeInUp}
          className="text-center p-8 bg-gradient-to-br from-purple-50 to-purple-100 border-l-4 border-purple-600 rounded-r-lg"
        >
          <div className="text-4xl font-light text-purple-900 mb-3">
            <CountUp end={8} duration={1.5} />
          </div>
          <div className="text-sm font-semibold uppercase tracking-wider text-purple-700">Objetivos con LOI y due diligence avanzada</div>
        </motion.div>
        <motion.div
          variants={fadeInUp}
          className="text-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 border-l-4 border-orange-600 rounded-r-lg"
        >
          <div className="text-4xl font-light text-orange-900 mb-3">
            <CountUp end={200} duration={1.5} />%
          </div>
          <div className="text-sm font-semibold uppercase tracking-wider text-orange-700">Incremento en valor estimado (2.0× al llevar yield 7% → 14%)</div>
        </motion.div>
      </motion.div>

      <div className="bg-blue-900 text-white p-10 rounded-lg">
        <h3 className="text-2xl font-light mb-6 border-b border-blue-700 pb-4">Por qué nosotros</h3>
        <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-base">
          <div className="flex gap-4">
            <CheckCircle className="text-blue-300 flex-shrink-0 mt-1" size={24} />
            <div>
              <div className="font-semibold text-blue-100 mb-1">Blueprint probado de MiraLabs</div>
              <div className="text-blue-200 text-base">
                Framework propietario para migrar operaciones Web1/Web2 a IA, agentes autónomos y tokenización regulada.
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <CheckCircle className="text-blue-300 flex-shrink-0 mt-1" size={24} />
            <div>
              <div className="font-semibold text-blue-100 mb-1">Ingresos desde el día uno</div>
              <div className="text-blue-200 text-base">
                Las 8 firmas generan comisiones de gestión y performance (~US$19.7M anuales) sin depender de levantar nuevo capital.
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <CheckCircle className="text-blue-300 flex-shrink-0 mt-1" size={24} />
            <div>
              <div className="font-semibold text-blue-100 mb-1">Equipo operador</div>
              <div className="text-blue-200 text-base">
                Fundadores con M&amp;A en finanzas, despliegues de IA y licencias regulatorias en Suiza, Luxemburgo y EE. UU.
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <CheckCircle className="text-blue-300 flex-shrink-0 mt-1" size={24} />
            <div>
              <div className="font-semibold text-blue-100 mb-1">Economía accretiva</div>
              <div className="text-blue-200 text-base">
                Pago medio &lt;2.2% del AUM; el uplift a 14% de rendimiento eleva comisiones a US$27.8M/año y valoración a US$220-280M.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 rounded-lg border-l-4 border-blue-500">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-xl font-light mb-2">Estructura de inversión propuesta</div>
            <div className="text-base text-slate-300">
              Facility equity-deuda para cerrar adquisiciones, CapEx de migración y fondo de working capital
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl sm:text-5xl font-light text-blue-400">$35M</div>
            <div className="text-base text-slate-400 mt-2">Equity principal + línea de crédito sindicada</div>
          </div>
        </div>
      </div>
    </div>
  )
};
