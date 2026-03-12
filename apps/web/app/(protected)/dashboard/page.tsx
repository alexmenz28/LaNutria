import { Activity, Apple, Dumbbell, FileText, Users } from "lucide-react";

import Header from "../../../components/Header";
import DashboardRightPanel from "../../../components/dashboard/DashboardRightPanel";

export default function DashboardPage() {
  const cards = [
    {
      title: "Mis pacientes",
      description: "Accede al listado de pacientes y su informacion principal.",
      metric: "37",
      metricLabel: "pacientes",
      chip: "Activos",
      Icon: Users,
      sizeClass: "md:col-span-2 md:row-span-2 xl:col-span-2",
      featured: true,
    },
    {
      title: "Mis plantillas de recetas",
      description: "Gestiona y revisa tus recetas activas en un solo lugar.",
      metric: "24",
      metricLabel: "plantillas",
      chip: "Actualizadas",
      Icon: FileText,
      sizeClass: "xl:col-span-2",
    },
    {
      title: "Mis rutinas",
      description: "Consulta tus rutinas y su seguimiento diario de manera rapida.",
      metric: "8",
      metricLabel: "rutinas",
      chip: "En progreso",
      Icon: Dumbbell,
      sizeClass: "md:col-span-1 xl:col-span-1 xl:row-span-2",
    },
    {
      title: "Mis alimentos",
      description: "Organiza tus alimentos recomendados y planes nutricionales.",
      metric: "52",
      metricLabel: "registros",
      chip: "Sugeridos",
      Icon: Apple,
      sizeClass: "md:col-span-1 xl:col-span-1 xl:row-span-2",
    },
    {
      title: "Mis ejercicios",
      description: "Visualiza y da seguimiento a tus ejercicios asignados.",
      metric: "16",
      metricLabel: "sesiones",
      chip: "Semanal",
      Icon: Activity,
      sizeClass: "md:col-span-2 xl:col-span-2",
    },
  ];

  return (
    <section className="h-full p-4 text-slate-900 dark:text-slate-100">
      <div className="grid h-full gap-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-stretch">
        <div className="flex min-h-0 flex-col">
          <Header />

          <div className="mt-4 flex-1">
            <div className="grid auto-rows-fr gap-6 md:grid-cols-2 xl:grid-cols-4">
              {cards.map(({ title, description, metric, metricLabel, chip, Icon, sizeClass, featured }) => {
                const isMainCard = Boolean(featured);
                const showRoutineList = title === "Mis rutinas";
                const showFoodList = title === "Mis alimentos";
                const pinFooterToBottom = showRoutineList || showFoodList;

                return (
                <article
                  key={title}
                  className={`relative overflow-hidden rounded-3xl bg-sky-100 p-6 dark:bg-sky-900/30 ${pinFooterToBottom ? "flex flex-col" : ""} ${sizeClass}`}
                >
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-600 text-white dark:bg-sky-400 dark:text-sky-950">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-sky-700 dark:bg-sky-800/60 dark:text-sky-200">
                      {chip}
                    </span>
                  </div>

                  <h3 className={`relative mt-4 font-semibold ${isMainCard ? "text-2xl" : "text-xl"}`}>{title}</h3>
                  <p className="relative mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>

                  {isMainCard ? (
                    <>
                      <div className="relative mt-5 grid gap-2 sm:grid-cols-3">
                        <select className="rounded-xl bg-white/80 px-3 py-2 text-xs font-medium text-slate-700 outline-none dark:bg-sky-800/60 dark:text-sky-100">
                          <option>Todas las edades</option>
                          <option>0-17</option>
                          <option>18-35</option>
                          <option>36-55</option>
                          <option>56+</option>
                        </select>
                        <select className="rounded-xl bg-white/80 px-3 py-2 text-xs font-medium text-slate-700 outline-none dark:bg-sky-800/60 dark:text-sky-100">
                          <option>Todos los generos</option>
                          <option>Femenino</option>
                          <option>Masculino</option>
                          <option>No binario</option>
                        </select>
                        <select className="rounded-xl bg-white/80 px-3 py-2 text-xs font-medium text-slate-700 outline-none dark:bg-sky-800/60 dark:text-sky-100">
                          <option>Todos los estados</option>
                          <option>Activos</option>
                          <option>En seguimiento</option>
                          <option>Nuevos</option>
                        </select>
                      </div>

                      <div className="relative mt-5 rounded-2xl bg-white/60 p-4 dark:bg-sky-800/40">
                        <div className="mb-3 flex items-center justify-between">
                          <p className="text-xs font-semibold text-slate-600 dark:text-sky-200">Distribucion de pacientes</p>
                          <div className="flex items-center gap-3 text-[11px]">
                            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-sky-200">
                              <span className="h-2 w-2 rounded-full bg-sky-500" />
                              F
                            </span>
                            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-sky-200">
                              <span className="h-2 w-2 rounded-full bg-sky-300" />
                              M
                            </span>
                          </div>
                        </div>
                        <div className="flex h-24 items-end justify-between gap-2">
                          {[65, 82, 58, 91, 74, 88].map((value, idx) => (
                            <div key={idx} className="flex w-full flex-col items-center justify-end gap-1">
                              <div className="w-full rounded-md bg-sky-300/80" style={{ height: `${Math.max(22, value - 18)}%` }} />
                              <div className="w-full rounded-md bg-sky-500/90" style={{ height: `${Math.max(18, value - 32)}%` }} />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="relative mt-5 flex items-end justify-between">
                        <div>
                          <p className="text-5xl font-semibold tracking-tight">{metric}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-300">{metricLabel}</p>
                        </div>
                        <button
                          type="button"
                          className="rounded-xl bg-sky-200 px-3 py-2 text-xs font-semibold text-sky-900 dark:bg-sky-700/60 dark:text-sky-100"
                        >
                          Ver detalle
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      {showRoutineList && (
                        <ul className="relative mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                          <li className="rounded-lg bg-white/50 px-3 py-2 dark:bg-sky-800/40">Fuerza tren superior</li>
                          <li className="rounded-lg bg-white/50 px-3 py-2 dark:bg-sky-800/40">Cardio moderado 30 min</li>
                          <li className="rounded-lg bg-white/50 px-3 py-2 dark:bg-sky-800/40">Movilidad y estiramientos</li>
                        </ul>
                      )}

                      {showFoodList && (
                        <ul className="relative mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                          <li className="rounded-lg bg-white/50 px-3 py-2 dark:bg-sky-800/40">Desayuno alto en proteina</li>
                          <li className="rounded-lg bg-white/50 px-3 py-2 dark:bg-sky-800/40">Almuerzo balanceado</li>
                          <li className="rounded-lg bg-white/50 px-3 py-2 dark:bg-sky-800/40">Cena ligera y fibra</li>
                        </ul>
                      )}

                      <div className={`relative flex items-end justify-between ${pinFooterToBottom ? "mt-auto pt-6" : "mt-6"}`}>
                        <div>
                          <p className="text-3xl font-semibold tracking-tight">{metric}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{metricLabel}</p>
                        </div>
                        <button
                          type="button"
                          className="rounded-xl bg-sky-200 px-3 py-2 text-xs font-semibold text-sky-900 dark:bg-sky-700/60 dark:text-sky-100"
                        >
                          Ver detalle
                        </button>
                      </div>
                    </>
                  )}
                </article>
              );
              })}
            </div>
          </div>
        </div>

        <div className="h-full">
          <DashboardRightPanel />
        </div>
      </div>
    </section>
  );
}
