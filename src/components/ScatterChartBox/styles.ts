import styled, { keyframes } from 'styled-components';

const animate = keyframes`
    0% {
        transform: translateY(20px);
        opacity: 0;
    }
    100% {
        transform: translateY(0);
        opacity: 1;
    }
`;

export const Container = styled.div`
    width: 48%;
    min-height: 300px;

    margin: 10px 0;
    padding: 24px 20px;

    border-radius: 7px;

    background-color: ${props => props.theme.title === 'dark' ? '#15262B' : props.theme.colors.tertiary};
    color: ${props => props.theme.colors.white};
    border: 1px solid ${props => props.theme.title === 'light' ? 'rgba(42, 59, 52, 0.14)' : 'transparent'};

    animation: ${animate} .4s;

    > h2 {
        margin-bottom: 14px;
    }

    @media(max-width: 1200px){
        width: 100%;
    }
`;

export const ChartContainer = styled.div`
    width: 100%;
    height: 235px;
`;
