import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';

const MyChart = () => {
    const data = [
        { month: "Jan", revenue: 4200, expenses: 2800, profit: 1400 },
        { month: "Feb", revenue: 4600, expenses: 3000, profit: 1600 },
        { month: "Mar", revenue: 5100, expenses: 3200, profit: 1900 },
        { month: "Apr", revenue: 5800, expenses: 3500, profit: 2300 },
        { month: "May", revenue: 6400, expenses: 3800, profit: 2600 },
        { month: "Jun", revenue: 7200, expenses: 4100, profit: 3100 },
        ];
    const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
        <div style={{
            backgroundColor: '#1a1a1aff', // Dark background
            color: '#ccccccff',        // White text
            padding: '10px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
        }}>
            <p>{label}</p>
            {payload.map((entry, index) => (
            <p key={index}>{entry.name}: {entry.value}</p>
            ))}
        </div>
        );
    }

    return null;
    };
    return (
        <BarChart
        style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
        responsive
        data={data}
        margin={{
            top: 5,
            right: 0,
            left: 0,
            bottom: 5,
        }}
        >
        <CartesianGrid strokeDasharray="1 1" stroke="#444444" />
        <XAxis dataKey="month" />
        <YAxis width="auto" />
        <Tooltip content={CustomTooltip} cursor={{ fill: "rgba(43, 43, 43, 0.59)" }}/>
        <Legend />
        <Bar dataKey="revenue" fill="#00FFAB" activeBar={false}/>
        <Bar dataKey="expenses" fill="#FF4C4C" activeBar={false}/>
        <RechartsDevtools />
        </BarChart>
    );
};

export default MyChart;