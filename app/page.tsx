import SalesChart from '@/components/charts/SalesChart';

export default function DashboardPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Sales Dashboard</h1>
      <p className="mt-2 text-gray-600">
        Select a year to view sales data.
      </p>

      <div className="mt-8">
        <SalesChart />
      </div>
    </main>
  );
}
