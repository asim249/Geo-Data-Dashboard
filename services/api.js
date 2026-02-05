
import { ProjectStatus } from '../constants';

const generateMockData = (count = 5050) => {
  const statuses = [ProjectStatus.ACTIVE, ProjectStatus.INACTIVE, ProjectStatus.PENDING];
  const projects = [];

  for (let i = 1; i <= count; i++) {
    const lat = 40 + (Math.random() - 0.5) * 40;
    const lng = -100 + (Math.random() - 0.5) * 60;
    
    projects.push({
      id: `PRJ-${String(i).padStart(5, '0')}`,
      projectName: `Strategic Project ${String(i).padStart(4, '0')}`,
      latitude: parseFloat(lat.toFixed(6)),
      longitude: parseFloat(lng.toFixed(6)),
      status: statuses[i % statuses.length],
      lastUpdated: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString()
    });
  }
  return projects;
};

export const fetchProjects = async () => {
  await new Promise(resolve => setTimeout(resolve, 600));
  return generateMockData();
};
