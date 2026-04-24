"use client";

import "./dashboard.css";
import { useState } from "react";
import { Line } from "react-chartjs-2";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

// Tipagem dos cenários
type Cenario = "conservador" | "moderado" | "agressivo" | "geral";

export default function DashboardFuturo() {
  const [cenario, setCenario] = useState<Cenario>("geral");

  const labels = ["2026", "2027", "2028", "2029", "2030"];

  // Tipagem dos datasets
  const datasets: Record<
    Cenario,
    {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
      tension: number;
    }[]
  > = {
    conservador: [
      {
        label: "Conservador - Rendimentos",
        data: [2, 3, 4, 4.5, 5],
        borderColor: "#10b981",
        backgroundColor: "rgba(16,185,129,0.2)",
        tension: 0.3,
      },
      {
        label: "Conservador - Risco",
        data: [1, 1, 1.5, 1.5, 2],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239,68,68,0.2)",
        tension: 0.3,
      },
    ],
    moderado: [
      {
        label: "Moderado - Rendimentos",
        data: [3, 4.5, 6, 6.5, 7],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
        tension: 0.3,
      },
      {
        label: "Moderado - Risco",
        data: [2, 2.5, 3, 3.5, 4],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239,68,68,0.2)",
        tension: 0.3,
      },
    ],
    agressivo: [
      {
        label: "Agressivo - Rendimentos",
        data: [5, 7, 9, 11, 13],
        borderColor: "#facc15",
        backgroundColor: "rgba(250,204,21,0.2)",
        tension: 0.3,
      },
      {
        label: "Agressivo - Risco",
        data: [4, 5, 6, 7, 8],
        borderColor: "#ef4444",
        backgroundColor: "rgba(239,68,68,0.2)",
        tension: 0.3,
      },
    ],
    geral: [
      {
        label: "Conservador - Rendimentos",
        data: [2, 3, 4, 4.5, 5],
        borderColor: "#10b981",
        backgroundColor: "rgba(16,185,129,0.2)",
        tension: 0.3,
      },
      {
        label: "Moderado - Rendimentos",
        data: [3, 4.5, 6, 6.5, 7],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
        tension: 0.3,
      },
      {
        label: "Agressivo - Rendimentos",
        data: [5, 7, 9, 11, 13],
        borderColor: "#facc15",
        backgroundColor: "rgba(250,204,21,0.2)",
        tension: 0.3,
      },
    ],
  };

  const data = {
    labels,
    datasets: datasets[cenario],
  };

  // Tipagem da tabela
  const tabela: Record<
    Cenario,
    {
      ganhos: string;
      perdas: string;
      tempoGanhos: string;
      tempoInvest: string;
    }
  > = {
    conservador: {
      ganhos: "5-7%",
      perdas: "1-2%",
      tempoGanhos: "2-3 anos",
      tempoInvest: "5 anos",
    },
    moderado: {
      ganhos: "10-12%",
      perdas: "3-4%",
      tempoGanhos: "1-2 anos",
      tempoInvest: "4 anos",
    },
    agressivo: {
      ganhos: "20-25%",
      perdas: "6-8%",
      tempoGanhos: "6-12 meses",
      tempoInvest: "3 anos",
    },
    geral: {
      ganhos: "Média 12-15%",
      perdas: "3-5%",
      tempoGanhos: "Variável",
      tempoInvest: "3-5 anos",
    },
  };

  return (
    <main className="container fade-in">
      <h1 className="titulo">Projeções Futuras</h1>

      <div className="botoes">
        <button onClick={() => setCenario("conservador")}>Conservador</button>
        <button onClick={() => setCenario("moderado")}>Moderado</button>
        <button onClick={() => setCenario("agressivo")}>Agressivo</button>
        <button onClick={() => setCenario("geral")}>Geral</button>
      </div>

      <div className="dashboard-grid">
        <div className="grafico-card">
          <h2 className="subtitulo">Cenário: {cenario}</h2>
          <Line data={data} />
        </div>

        <div className="tabela-card">
          <h2 className="subtitulo">Descrição do Cenário</h2>
          <table>
            <thead>
              <tr>
                <th>Ganhos Prev.</th>
                <th>Perdas Prev.</th>
                <th>Tempo Est. Ganhos</th>
                <th>Tempo Invest.</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <FaArrowUp /> {tabela[cenario].ganhos}
                </td>
                <td>
                  <FaArrowDown /> {tabela[cenario].perdas}
                </td>
                <td>{tabela[cenario].tempoGanhos}</td>
                <td>{tabela[cenario].tempoInvest}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
