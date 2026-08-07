import { useEffect, useState } from "react";
import { FileText, Brain } from "lucide-react";
import { getDashboardStats } from "../../api/dashboardApi";

export default function StatsCards() {
  const [stats, setStats] = useState({
    documents: 0,
    flashcards: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const res = await getDashboardStats();
      setStats(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const cards = [
    {
      title: "Documents",
      value: stats.documents,
      icon: <FileText size={28} />,
    },
    {
      title: "Flashcards",
      value: stats.flashcards,
      icon: <Brain size={28} />,
    },
  ];

  return (
    <section className="stats-grid">
      {cards.map((card) => (
        <div className="stats-card glass" key={card.title}>
          <div className="stats-icon">
            {card.icon}
          </div>

          <div className="stats-content">
            <h3>{loading ? "--" : card.value}</h3>
            <p>{card.title}</p>
          </div>
        </div>
      ))}
    </section>
  );
}