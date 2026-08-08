import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export default function Dashboard({ monitoring }) {

    const ok = monitoring?.ok_count || 0;
    const ng = monitoring?.ng_count || 0;
    const ngVisual = monitoring?.ng_visual || 0;

    const total = ok + ng + ngVisual;

    const ngPercent =
        total > 0
            ? (((ng + ngVisual) / total) * 100).toFixed(2)
            : 0;

    const status = monitoring?.machine_status || 'STOP';

    const today = new Date();

    const running = monitoring?.running_time || 0;
    const lost_time = monitoring?.lost_time || 0;

    const hour = new Date().getHours();

    let shift = 1;

    if (hour >= 16 && hour < 24) {
        shift = 2;
    }

    if (hour >= 0 && hour < 8) {
        shift = 3;
    }

    const chartData = {
        labels: ['OK Counter', 'NG Bocor', 'NG Visual'],
        datasets: [
            {
                label: 'Jumlah',
                data: [ok, ng, ngVisual],
                backgroundColor: [
                    '#22c55e',
                    '#ef4444',
                    '#f97316',
                ],
            },
        ],
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">
                        MONITORING DELAY VALVE
                    </h2>

                    <div className="text-sm text-gray-500">
                        {today.toLocaleDateString('id-ID')}
                    </div>
                </div>
            }
        >
            <Head title="Monitoring Delay Valve" />

            <div className="p-6 bg-slate-100 min-h-screen">

                {/* KPI */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-5">

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-green-500">
                        <p className="text-gray-500 text-sm">
                            OK Count
                        </p>

                        <h1 className="text-4xl font-bold text-green-600 mt-2">
                            {ok}
                        </h1>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-red-500">
                        <p className="text-gray-500 text-sm">
                            NG Count
                        </p>

                        <h1 className="text-4xl font-bold text-red-600 mt-2">
                            {ng}
                        </h1>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-orange-500">
                        <p className="text-gray-500 text-sm">
                            NG Visual 
                        </p>

                        <h1 className="text-4xl font-bold text-orange-600 mt-2">
                            {ngVisual}
                        </h1>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-blue-500">
                        <p className="text-gray-500 text-sm">
                            NG %
                        </p>

                        <h1 className="text-4xl font-bold text-blue-600 mt-2">
                            {ngPercent}%
                        </h1>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-yellow-500">
                        <p className="text-gray-500 text-sm">
                            Total Production
                        </p>

                        <h1 className="text-4xl font-bold text-yellow-600 mt-2">
                            {total}
                        </h1>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-indigo-500">
                        <p className="text-gray-500 text-sm">
                            Running 
                        </p>

                        <h1 className="text-4xl font-bold text-indigo-600 mt-2">
                            {running}
                        </h1>

                        <p className="text-sm text-gray-500">
                            Minutes
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-pink-500">
                        <p className="text-gray-500 text-sm">
                            Lost Time
                        </p>

                        <h1 className="text-4xl font-bold text-pink-600 mt-2">
                            {lost_time}
                        </h1>

                        <p className="text-sm text-gray-500">
                            Minutes
                        </p>
                    </div>

                </div>

                {/* STATUS MESIN */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">

                    <div className="bg-white rounded-xl shadow p-6">

                        <h3 className="font-bold text-lg mb-4">
                            Machine Status
                        </h3>

                        <div
                            className={`flex items-center justify-center rounded-xl p-6 text-white text-2xl font-bold
                            ${
                                status === 'RUNNING'
                                    ? 'bg-green-600'
                                    : 'bg-red-600'
                            }`}
                        >

                            <div
                                className={`w-5 h-5 rounded-full mr-3
                                ${
                                    status === 'RUNNING'
                                        ? 'bg-green-200'
                                        : 'bg-red-200'
                                }`}
                            ></div>

                            {status === 'RUNNING'
                                ? 'MACHINE RUNNING'
                                : 'MACHINE STOP'}

                        </div>

                    </div>

                    <div className="bg-white rounded-xl shadow p-6 mt-5" >

                        <h3 className="font-bold text-lg mb-4">
                            Active Shift
                        </h3>

                        <div className="text-center">

                            <span className="text-5xl font-bold text-blue-600">
                                SHIFT {shift}
                            </span>

                        </div>

                    </div>

                </div>

                {/* INFORMASI PRODUKSI */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">

                    <div className="bg-white rounded-xl shadow p-6">

                        <h3 className="font-bold text-lg mb-4">
                            Production Information
                        </h3>

                        <table className="w-full">

                            <tbody>

                                <tr className="border-b">
                                    <td className="py-2 font-medium">
                                        Date
                                    </td>
                                    <td>
                                        {monitoring?.tanggal || '-'}
                                    </td>
                                </tr>

                                <tr className="border-b">
                                    <td className="py-2 font-medium">
                                        Total Production
                                    </td>
                                    <td>
                                        {total}
                                    </td>
                                </tr>

                                <tr className="border-b">
                                    <td className="py-2 font-medium">
                                        Running 
                                    </td>
                                    <td>
                                        {running} Minutes
                                    </td>
                                </tr>

                                <tr className="border-b">
                                    <td className="py-2 font-medium">
                                        Lost Time
                                    </td>
                                    <td>
                                        {lost_time} Minutes
                                    </td>
                                </tr>

                                <tr>
                                    <td className="py-2 font-medium">
                                        Machine Status
                                    </td>
                                    <td>
                                        {status}
                                    </td>
                                </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className="bg-white rounded-xl shadow p-6">

                        <h3 className="font-bold text-lg mb-4">
                            Production Summary
                        </h3>

                        <table className="w-full">

                            <tbody>

                                <tr className="border-b">
                                    <td className="py-2 font-medium">OK Count</td>
                                    <td>{ok}</td>
                                </tr>

                                <tr className="border-b">
                                    <td className="py-2 font-medium">NG Count</td>
                                    <td>{ng}</td>
                                </tr>

                                <tr className="border-b">
                                    <td className="py-2 font-medium">NG Visual</td>
                                    <td>{ngVisual}</td>
                                </tr>


                            </tbody>

                        </table>

                    </div>

                </div>

                {/* GRAFIK */}
                <div className="bg-white rounded-xl shadow p-6 mt-6">

                    <h3 className="font-bold text-lg mb-4">
                        Production Chart
                    </h3>

                    <Bar data={chartData} />

                </div>

                {/* LOST TIME */}
                <div className="bg-white rounded-xl shadow p-6 mt-6">

                    <h3 className="font-bold text-lg mb-4">
                        Lost Time History
                    </h3>

                    <table className="w-full border">

                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-2">Start Time</th>
                                <th className="border p-2">End Time</th>
                                <th className="border p-2">Duration</th>
                                <th className="border p-2">Reason</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td className="border p-2 text-center">-</td>
                                <td className="border p-2 text-center">-</td>
                                <td className="border p-2 text-center">-</td>
                                <td className="border p-2 text-center">
                                    No Data Available
                                </td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </AuthenticatedLayout>
    );
}