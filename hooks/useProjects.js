
import { useState, useMemo, useEffect } from 'react';
import { fetchProjects } from '../services/api';

export const useProjects = () => {
  const [allProjects, setAllProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'projectName', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  useEffect(() => {
    fetchProjects()
      .then(data => {
        setAllProjects(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load projects');
        setLoading(false);
      });
  }, []);

  const filteredProjects = useMemo(() => {
    if (!searchTerm.trim()) return allProjects;
    const term = searchTerm.toLowerCase();
    return allProjects.filter(p => 
      p.projectName.toLowerCase().includes(term) ||
      p.id.toLowerCase().includes(term) ||
      p.status.toLowerCase().includes(term)
    );
  }, [allProjects, searchTerm]);

  const sortedProjects = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return filteredProjects;

    return [...filteredProjects].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [filteredProjects, sortConfig]);

  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedProjects.slice(start, start + itemsPerPage);
  }, [sortedProjects, currentPage]);

  const totalPages = Math.ceil(sortedProjects.length / itemsPerPage);

  const toggleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  return {
    allProjects,
    paginatedProjects,
    totalCount: sortedProjects.length,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    sortConfig,
    toggleSort,
    currentPage,
    setCurrentPage,
    totalPages
  };
};
