import React from 'react';
import {
    ResponsiveContainer,
    AreaChart,
    Area,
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

interface IAreaChartBoxProps {
    data: {
        month: string;
        amountEntry: number;
        amountOutput: number;
    }[];
}

const AreaChartBox: React.FC<IAreaChartBoxProps> = ({ data }) => (
    <Container>
        <h2>Evolucao mensal (area)</h2>

        <ChartContainer>
            <ResponsiveContainer>
                <AreaChart data={data} margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#8ea99c" />
                    <XAxis dataKey="month" stroke="#8ea99c" />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Legend />
                    <Area
                        type="monotone"
                        dataKey="amountEntry"
                        name="Entradas"
                        stroke="#006341"
                        fill="#006341"
                        fillOpacity={0.25}
                        strokeWidth={3}
                    />
                    <Area
                        type="monotone"
                        dataKey="amountOutput"
                        name="Saidas"
                        stroke="#0057A8"
                        fill="#0057A8"
                        fillOpacity={0.2}
                        strokeWidth={3}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </ChartContainer>
    </Container>
);

export default AreaChartBox;
