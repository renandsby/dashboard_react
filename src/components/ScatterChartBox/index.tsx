import React from 'react';
import {
    ResponsiveContainer,
    ScatterChart,
    Scatter,
    XAxis,
    YAxis,
    CartesianGrid,
    ZAxis,
    Tooltip,
    Legend,
} from 'recharts';

import formatCurrency from '../../utils/formatCurrency';

import {
    Container,
    ChartContainer,
} from './styles';

interface IScatterChartBoxProps {
    data: {
        month: string;
        amountEntry: number;
        amountOutput: number;
        balance: number;
    }[];
}

const ScatterChartBox: React.FC<IScatterChartBoxProps> = ({ data }) => (
    <Container>
        <h2>Dispersao entrada x saida</h2>

        <ChartContainer>
            <ResponsiveContainer>
                <ScatterChart margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#8ea99c" />
                    <XAxis type="number" dataKey="amountEntry" name="Entradas" stroke="#8ea99c" tickFormatter={(value) => Number(value).toFixed(0)} />
                    <YAxis type="number" dataKey="amountOutput" name="Saidas" stroke="#8ea99c" tickFormatter={(value) => Number(value).toFixed(0)} />
                    <ZAxis type="number" dataKey="balance" range={[80, 280]} name="Saldo" />
                    <Tooltip
                        cursor={{ strokeDasharray: '3 3' }}
                        formatter={(value, name) => {
                            if (name === 'month') return value;
                            return formatCurrency(Number(value));
                        }}
                    />
                    <Legend />
                    <Scatter name="Meses" data={data} fill="#FFCD00" />
                </ScatterChart>
            </ResponsiveContainer>
        </ChartContainer>
    </Container>
);

export default ScatterChartBox;
