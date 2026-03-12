import { CalendarDays, ChevronRight, ClipboardList, Plus, Settings2 } from "lucide-react";

const medications = [
  { name: "Omeprazole", dosage: "250mg", frequency: "1x Daily" },
  { name: "Atorvastatin", dosage: "75mg", frequency: "1x Daily" },
  { name: "Lisinopril", dosage: "110mg", frequency: "2x Daily" },
  { name: "Levothyroxine", dosage: "350mg", frequency: "2x Daily" },
];

export default function DashboardRightPanel() {
  return (
    <aside className="flex h-full flex-col rounded-3xl bg-white p-6 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-transparent text-slate-600 dark:text-slate-300"
          aria-label="Profile menu"
        >
          <ClipboardList className="h-5 w-5" />
        </button>
        <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-slate-300 to-slate-500">
          <span className="text-lg font-semibold text-white">DS</span>
          <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">8</span>
        </div>
        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-transparent text-slate-600 dark:text-slate-300"
          aria-label="Settings"
        >
          <Settings2 className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-5 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Dekomori Sanae</h2>
        <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm">
          <div>
            <p className="text-slate-500 dark:text-slate-400">Location</p>
            <p className="mt-1 font-semibold">Japan</p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">Age</p>
            <p className="mt-1 font-semibold">21</p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">Weight</p>
            <p className="mt-1 font-semibold">54kg</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h3 className="text-lg font-semibold">My Medications</h3>
        <button
          type="button"
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-600 dark:text-slate-300"
        >
          <CalendarDays className="h-4 w-4" />
          Newest
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {medications.map((medication) => (
          <div key={medication.name} className="flex items-center gap-3 rounded-2xl p-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-transparent text-slate-600 dark:text-slate-300">
              <ClipboardList className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate font-semibold">{medication.name}</p>
                <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">
                  Suggested
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {medication.dosage}  {medication.frequency}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400 dark:text-slate-500" />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="mt-auto flex w-full items-center justify-center gap-2 rounded-2xl bg-transparent px-4 py-5 font-semibold"
      >
        <Plus className="h-5 w-5" />
        Add New Medication
      </button>
    </aside>
  );
}
