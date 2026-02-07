import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { X } from 'lucide-react';

interface TrendChartProps {
    sourceType: string;
    data: any[];
    onClose: () => void;
}

export function TrendChart({ sourceType, data, onClose }: TrendChartProps) {
    // Split data into historical and prediction for better rendering if needed,
    // but Recharts allows us to use strokeDasharray conditionally or just two lines.
    const historical = data.filter(d => !d.isPrediction);
    const prediction = data.filter(d => d.isPrediction || d === historical[historical.length - 1]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-8 relative overflow-hidden">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <X size={24} className="text-gray-500" />
                </button>

                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 capitalize">{sourceType} Trend Analysis</h2>
                    <p className="text-gray-500">Real-time tracking and predictive forecasting</p>
                </div>

                <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis
                                dataKey="time"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9ca3af', fontSize: 12 }}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9ca3af', fontSize: 12 }}
                            />
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                            />

                            {/* Historical Line */}
                            <Line
                                type="monotone"
                                data={historical}
                                dataKey="value"
                                stroke="#2563eb"
                                strokeWidth={3}
                                dot={{ r: 4, fill: '#2563eb' }}
                                activeDot={{ r: 6 }}
                                animationDuration={1000}
                            />

                            {/* Prediction Line (Dotted) */}
                            <Line
                                type="monotone"
                                data={prediction}
                                dataKey="value"
                                stroke="#2563eb"
                                strokeWidth={3}
                                strokeDasharray="5 5"
                                dot={{ r: 4, fill: '#2563eb', strokeWidth: 2, stroke: '#60a5fa' }}
                                animationDuration={1000}
                            />

                            <ReferenceLine x={historical[historical.length - 1]?.time} stroke="#f59e0b" strokeDasharray="3 3">

                            </ReferenceLine>
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="mt-6 flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-0.5 bg-blue-600"></div>
                        <p className="text-gray-600">Current Data</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-0.5 bg-blue-600 border-t border-dashed border-gray-100"></div>
                        <p className="text-gray-600">AI Prediction</p>
                    </div>
                    <div className="ml-auto bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-medium">
                        Live Feed: Active
                    </div>
                </div>
            </div>
        </div>
    );
}
