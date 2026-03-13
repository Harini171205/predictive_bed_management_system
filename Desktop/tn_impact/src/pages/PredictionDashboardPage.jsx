import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export default function PredictionDashboardPage({ predictionData, totalBeds }) {
  const warnings = predictionData.filter((item) => item.expectedOccupancy >= totalBeds)

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-white bg-white p-5 shadow-soft">
        <h3 className="text-xl font-bold text-slate-800">Future Bed Demand Predictions</h3>
        <p className="mb-5 text-sm text-slate-500">
          Predicted patient inflow and projected occupancy for upcoming days.
        </p>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={predictionData}>
              <defs>
                <linearGradient id="inflowGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1677c8" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#1677c8" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="occupancyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="inflow" stroke="#1677c8" fill="url(#inflowGradient)" />
              <Area
                type="monotone"
                dataKey="expectedOccupancy"
                stroke="#ef4444"
                fill="url(#occupancyGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="rounded-2xl border border-white bg-white p-5 shadow-soft">
        <h4 className="text-lg font-bold text-slate-800">Capacity Alerts</h4>
        <p className="mb-4 text-sm text-slate-500">Warnings when beds are expected to be full.</p>

        {warnings.length === 0 ? (
          <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            No critical overflow expected based on current forecast.
          </p>
        ) : (
          <div className="space-y-3">
            {warnings.map((item) => (
              <div
                key={item.day}
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
              >
                {item.day}: Expected occupancy reaches {item.expectedOccupancy} beds. Prepare overflow strategy.
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
