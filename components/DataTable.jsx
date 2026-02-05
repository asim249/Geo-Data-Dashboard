import React, { useRef, useEffect } from 'react';

export default function DataTable({
  projects,
  selectedId,
  onSelect,
  sortConfig,
  onSort,
  searchTerm,
  onSearch,
  currentPage,
  totalPages,
  onPageChange,
  totalResults
}) {
  const rowRefs = useRef({});

  useEffect(() => {
    if (selectedId && rowRefs.current[selectedId]) {
      rowRefs.current[selectedId].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest'
      });
    }
  }, [selectedId]);

  return (
    <div className="data-table-container">
      <div className="table-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => {
              onSearch(e.target.value);
              onPageChange(1);
            }}
          />
        </div>
        <div className="results-count">
          {totalResults.toLocaleString()} Records
        </div>
      </div>

      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th onClick={() => onSort('projectName')}>
                Project Name {sortConfig.key === 'projectName' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}
              </th>
              <th>Coordinates</th>
              <th onClick={() => onSort('status')}>
                Status {sortConfig.key === 'status' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}
              </th>
              <th onClick={() => onSort('lastUpdated')}>
                Updated {sortConfig.key === 'lastUpdated' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}
              </th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr
                key={p.id}
                // Fixed: Ref callback should return void or a cleanup function. Arrow function with direct assignment returns the assigned value.
                ref={(el) => { rowRefs.current[p.id] = el; }}
                onClick={() => onSelect(p.id)}
                className={selectedId === p.id ? 'row-selected' : ''}
              >
                <td>
                  <div className="project-name">{p.projectName}</div>
                  <div className="project-id">{p.id}</div>
                </td>
                <td className="coords">{p.latitude}, {p.longitude}</td>
                <td>
                  <span className={`status-badge status-${p.status.toLowerCase()}`}>
                    {p.status}
                  </span>
                </td>
                <td className="updated-date">
                  {new Date(p.lastUpdated).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-pagination">
        <button disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>Prev</button>
        <span>Page {currentPage} of {totalPages || 1}</span>
        <button disabled={currentPage === totalPages || totalPages === 0} onClick={() => onPageChange(currentPage + 1)}>Next</button>
      </div>
    </div>
  );
}