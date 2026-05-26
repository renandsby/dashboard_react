import React from 'react';
import {
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    Legend,
    Tooltip,
} from 'recharts';

import formatCurrency from '../../utils/formatCurrency';

import {
    Container,
    ChartContainer,
} from './styles';

interface IRadarChartBoxProps {
    data: {
        month: string;
        amountEntry: number;
        amountOutput: number;
    }[];
}

const RadarChartBox: React.FC<IRadarChartBoxProps> = ({ data }) => (
    <Container>
        <h2>Perfil mensal (radar)</h2>

        <ChartContainer>
            <ResponsiveContainer>
                <RadarChart outerRadius={82} data={data}>
                    <PolarGrid stroke="#8ea99c" />
                    <PolarAngleAxis dataKey="month" stroke="#8ea99c" />
                    <PolarRadiusAxis stroke="#8ea99c" tickFormatter={(value) => formatCurrency(Number(value)).replace('R$\u00a0', '')} />
                    <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                    <Legend />
                    <Radar
                        name="Entradas"
                        dataKey="amountEntry"
                        stroke="#006341"
                        fill="#006341"
                        fillOpacity={0.3}
                    />
                    <Radar
                        name="Saidas"
                        dataKey="amountOutput"
                        stroke="#0057A8"
                        fill="#0057A8"
                        fillOpacity={0.25}
                    />
                </RadarChart>
            </ResponsiveContainer>
        </ChartContainer>
    </Container>
);

export default RadarChartBox;
