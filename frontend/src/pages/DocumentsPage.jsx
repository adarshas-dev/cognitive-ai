import RecentDocuments from "../componentes/dashboard/RecentDocuments";

export default function DocumentsPage() {
  return (
    <div className="page content-page">

      <div className="documents-page-header">

        <div>
          <h1>My Documents</h1>

          <p>
            Manage all your uploaded study materials in one place.
          </p>
        </div>

      </div>

      <RecentDocuments />

    </div>
  );
}