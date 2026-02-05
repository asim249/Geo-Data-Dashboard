# Geo Data Dashboard

A React based Geo Data Dashboard that visualizes large scale tabular and spatial data using an interactive table and map.  
The application demonstrates synchronization between UI components, performance optimization for large datasets, and clean frontend architecture.

---

## 🚀 Project Overview

This project displays a list of projects along with their geographic locations (latitude & longitude) in both a data table and an interactive map.  
Users can explore projects efficiently by using sorting, searching, pagination, and map interactions.

Key highlight of this dashboard is **two-way synchronization**:
- Selecting a table row highlights the corresponding marker on the map.
- Selecting a marker on the map highlights the corresponding row in the table.

---

## 🛠 Tech Stack

- **React** (Vite)
- **JavaScript (JSX only)** – no TypeScript
- **Leaflet** (OpenStreetMap) for map rendering
- **Custom CSS** (no UI libraries)
- **Local state management** using React hooks

---


This structure ensures:
- Clear separation of concerns
- Scalable and maintainable codebase
- Easy extension to backend or additional features

---

## ✨ Features

### 📊 Data Table
- Displays project data with the following columns:
  - Project Name
  - Latitude
  - Longitude
  - Status
  - Last Updated
- Client-side pagination
- Column sorting
- Text-based search & filtering
- Optimized to handle **5,000+ records** smoothly

---

### 🗺 Map Integration
- Interactive map using Leaflet and OpenStreetMap
- Markers plotted using latitude & longitude
- Table and map are fully synchronized:
  - Clicking a table row highlights the map marker
  - Clicking a map marker highlights the table row

---

### ⚙️ State Management
- Uses React local state only (`useState`, `useEffect`, `useMemo`)
- Single source of truth for selected project
- No Redux or external state libraries

---

### 🚀 Performance Considerations
- Large dataset (~5,000+ records) handled efficiently
- Client-side pagination prevents unnecessary DOM rendering
- Memoization (`useMemo`) used for sorting and filtering
- Minimal re-renders to keep UI responsive

---

## 🔌 Data Source

- Uses a mock API backed by a local JSON file
- Designed to be easily replaceable with a real backend (Node.js + Database)

---

## 🔮 Future Enhancements
- Backend integration (Node.js + MongoDB / PostgreSQL)
- Server-side pagination and filtering
- Distance-based calculations (nearest projects, radius filters)
- User location-based map interactions

---

## 🕒 Time Spent

**Total Time:** ~6–7 hours

- Project setup & structure: 30 minutes  
- Data table (sorting, filtering, pagination): 2 hours  
- Map integration & synchronization: 2.5 hours  
- Performance optimization: 1 hour  
- README & final polish: 45 minutes  

---

## 📸 Screenshots / Demo

![Geo Data Dashboard Demo](./gif/geo%20data%20dashboard.gif)

---

## 🧑‍💻 Developer

Developed by Asim Mir  
[GitHub: asim249](https://github.com/asim249)
