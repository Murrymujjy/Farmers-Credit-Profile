import { useMemo, useState } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#3f7f56", "#d69a2f"];

function formatCurrency(n: number) {
  return n.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export default function Calculator() {
  const [principal, setPrincipal] = useState(2000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(12);

  const { monthlyPayment, totalInterest, totalPayment } = useMemo(() => {
    const r = rate / 100 / 12;
    if (r === 0) {
      const payment = principal / months;
      return { monthlyPayment: payment, totalInterest: 0, totalPayment: principal };
    }
    const payment = (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const total = payment * months;
    return { monthlyPayment: payment, totalInterest: total - principal, totalPayment: total };
  }, [principal, rate, months]);

  const chartData = [
    { name: "Principal", value: Math.round(principal) },
    { name: "Interest", value: Math.round(totalInterest) },
  ];

  return (
    <div className="section max-w-4xl">
      <div className="mx-auto max-w-2xl text-center">
        <span className="chip">Loan Calculator</span>
        <h1 className="mt-3 text-3xl font-semibold text-forest-900">Estimate your repayments</h1>
        <p className="mt-2 text-earth-700">
          Get a quick sense of monthly payments and total interest before you apply for a loan.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card space-y-6 p-6">
          <div>
            <label className="flex justify-between text-sm font-medium text-forest-900">
              Loan amount <span>{formatCurrency(principal)}</span>
            </label>
            <input
              type="range"
              min={100}
              max={50000}
              step={100}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="mt-2 w-full accent-forest-600"
            />
          </div>
          <div>
            <label className="flex justify-between text-sm font-medium text-forest-900">
              Annual interest rate <span>{rate}%</span>
            </label>
            <input
              type="range"
              min={0}
              max={40}
              step={0.5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-2 w-full accent-forest-600"
            />
          </div>
          <div>
            <label className="flex justify-between text-sm font-medium text-forest-900">
              Loan term <span>{months} months</span>
            </label>
            <input
              type="range"
              min={1}
              max={60}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="mt-2 w-full accent-forest-600"
            />
          </div>
        </div>

        <div className="card p-6">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-forest-50 p-4">
              <p className="text-xl font-semibold text-forest-800">{formatCurrency(monthlyPayment)}</p>
              <p className="text-xs text-earth-600">Per month</p>
            </div>
            <div className="rounded-xl bg-wheat-50 p-4">
              <p className="text-xl font-semibold text-wheat-700">{formatCurrency(totalInterest)}</p>
              <p className="text-xs text-earth-600">Total interest</p>
            </div>
            <div className="rounded-xl bg-sage-50 p-4">
              <p className="text-xl font-semibold text-sage-700">{formatCurrency(totalPayment)}</p>
              <p className="text-xs text-earth-600">Total repayment</p>
            </div>
          </div>

          <div className="mt-6 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <p className="mt-4 text-xs text-earth-500">
            This is an illustrative estimate only. Actual loan terms depend on your lender.
          </p>
        </div>
      </div>
    </div>
  );
}
