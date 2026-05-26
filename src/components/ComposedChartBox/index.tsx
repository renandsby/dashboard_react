import React from 'react';
import {
    ResponsiveContainer,
    ComposedChart,
    Bar,
    Line,
    XAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';

import formatCurrency from '../../utils/formatCurrency';

import {
    Container,
    ChartContainer,
} from './styles';

interface IComposedChartBoxProps {
    data: {
        month: string;
        amountEntry: number;
        amountOutput: number;
        balance: number;
    }[];
}

const ComposedChartBox: React.FC<IComposedChartBoxProps> = ({ data }) => (
    <Container>
        <h2>Comparativo (barra + linha)</h2>

        <ChartContainer>
            <ResponsiveContainer>
                <ComposedChart data={data} margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#8ea99c" />
                    <XAxis dataKey="month" stroke="#8ea99c" />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Legend />
                    <Bar dataKey="amountOutput" name="Saidas" barSize={22} fill="#0057A8" radius={[6, 6, 0, 0]} />
                    <Line
                        type="monotone"
                        dataKey="amountEntry"
                        name="Entradas"
                        stroke="#006341"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                    />
                    <Line
                        type="monotone"
                        dataKey="balance"
                        name="Saldo"
                        stroke="#FFCD00"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                    />
                </ComposedChart>
            </ResponsiveContainer>
        </ChartContainer>
    </Container>
);

export default ComposedChartBox;
