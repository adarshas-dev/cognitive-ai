import { useEffect, useState } from "react";
import StatsCards from "../componentes/dashboard/StatsCards";
import WelcomeBanner from "../componentes/dashboard/WelcomeBanner";
import DashboardMiddle from "../componentes/dashboard/DashboardMiddle";
import RecentDashboardDocuments from "../componentes/dashboard/RecentDashboardDocuments";
import { getDashboardStats } from "../api/dashboardApi";
import { useAuth } from "../context/AuthContext";

export default function DashboardPage() {

  const { user } = useAuth();

  const [stats, setStats] = useState(null);

  const [loadingStats, setLoadingStats] =
    useState(true);

  useEffect(() => {

    loadDashboardStats();

  }, []);

  async function loadDashboardStats() {

    try {

      const res =
        await getDashboardStats();

      setStats(res.data);

    } catch (err) {

      console.error(
        "Failed to load dashboard:",
        err
      );

    } finally {

      setLoadingStats(false);

    }
  }

  return (

    <div className="dashboard-page">

      {/* Welcome */}

      <section className="dashboard-welcome">

        <div>

          <h1>
            Welcome back,{" "}
            <span>
              {user?.name || "there"}!
            </span>{" "}
            👋
          </h1>

          <p>
            Here's what's happening with your
            learning journey.
          </p>

        </div>

      </section>


      {/* Statistics */}

      <StatsCards
        stats={stats}
        loading={loadingStats}
      />


      {/* Progress + Recent quizzes */}

      <DashboardMiddle
        stats={stats}
        loading={loadingStats}
      />


      {/* Recent documents */}

      <RecentDashboardDocuments/>

    </div>

  );
}