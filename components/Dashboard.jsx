
import React, { useState } from 'react';
import DataTable from './DataTable';
import MapView from './MapView';
import { useProjects } from '../hooks/useProjects';

export default function Dashboard() {
  const {
    allProjects,
    paginatedProjects,
    totalCount,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    sortConfig,
    toggleSort,
    currentPage,
    setCurrentPage,
    totalPages
  } = useProjects();

  const [selectedProjectId, setSelectedProjectId] = useState(null);

  if (loading) return <div className="loader">Initializing Geo Data Dashboard...</div>;
  if (error) return <div className="error-screen">{error}</div>;

  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <div className="logo">GeoData<span>Dash</span></div>
        <div className="meta-info">Sync Engine v1.0.2</div>
      </header>
      
      <main className="dashboard-body">
        <div className="panel-left">
          <DataTable
            projects={paginatedProjects}
            selectedId={selectedProjectId}
            onSelect={setSelectedProjectId}
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
            sortConfig={sortConfig}
            onSort={toggleSort}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalResults={totalCount}
          />
        </div>
        <div className="panel-right">
          <MapView
            projects={allProjects}
            selectedId={selectedProjectId}
            onSelect={setSelectedProjectId}
          />
        </div>
      </main>

      <footer className="dashboard-footer">
        System Status: Operational | Records Loaded: {allProjects.length.toLocaleString()}
      </footer>
    </div>
  );
}
