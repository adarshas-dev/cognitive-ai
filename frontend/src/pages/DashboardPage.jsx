import QuickActions from "../componentes/dashboard/QuickActions";
import RecentDocuments from "../componentes/dashboard/RecentDocuments";
import StatsCards from "../componentes/dashboard/StatsCards";
import WelcomeBanner from "../componentes/dashboard/WelcomeBanner";

export default function DashboardPage() {
  return (
    <>
      <WelcomeBanner />
      <StatsCards />
      <QuickActions />
      <RecentDocuments />
    </>
  );
}