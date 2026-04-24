"use client";

import "./dashboard.css";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

export default function DashboardAtual() {
  const produtividadeMensal = {
    labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun"],
    datasets: [
      {
        label: "Produtividade (%)",
        data: [65, 72, 80, 78, 85, 90],
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.2)",
        tension: 0.3,
      },
    ],
  };

  const comparativoSetores = {
    labels: ["Ações", "Cripto", "Fundos", "Renda Fixa"],
    datasets: [
      {
        label: "Retorno (%)",
        data: [12, -5, 8, 4],
        backgroundColor: ["#10b981", "#ef4444", "#3b82f6", "#facc15"],
      },
    ],
  };

  return (
    <main className="container fade-in">
      <h1 className="titulo">Desempenho Atual</h1>

      <div className="grid">
        <div className="card">
          <h4>Ações</h4>
          <p className="valor verde">R$ 180.200</p>
          <span className="variacao verde">
            <FaArrowUp /> +1,82%
          </span>
        </div>

        <div className="card">
          <h4>Criptomoedas</h4>
          <p className="valor vermelho">R$ 75.400</p>
          <span className="variacao vermelho">
            <FaArrowDown /> -0,75%
          </span>
        </div>

        <div className="card">
          <h4>Fundos</h4>
          <p className="valor azul">R$ 120.300</p>
          <span className="variacao azul">
            <FaArrowUp /> +0,90%
          </span>
        </div>

        <div className="card">
          <h4>Renda Fixa</h4>
          <p className="valor amarelo">R$ 76.900</p>
          <span className="variacao amarelo">
            <FaArrowUp /> +0,30%
          </span>
        </div>
      </div>

      <section className="graficos">
        <div className="grafico-card">
          <h2 className="subtitulo">Produtividade Mensal</h2>
          <Line data={produtividadeMensal} />
        </div>

        <div className="grafico-card">
          <h2 className="subtitulo">Comparativo de Setores</h2>
          <Bar data={comparativoSetores} />
        </div>
      </section>
    </main>
  );
}
