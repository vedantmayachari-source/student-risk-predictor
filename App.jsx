import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import StudentLogin from './components/StudentLogin';
import AdminLogin from './components/AdminLogin';
import StudentDashboard from './components/StudentDashboard';
import AdminDashboard from './components/AdminDashboard';
import StudentInspection from './components/StudentInspection';

// Main App container that coordinates routes/views
function MainContent() {
  const { currentView } = useApp();

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home />;
      case 'student-login':
        return <StudentLogin />;
      case 'admin-login':
        return <AdminLogin />;
      case 'student-dashboard':
        return <StudentDashboard />;
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'student-inspection':
        return <StudentInspection />;
      default:
        return <Home />;
    }
  };

  return (
    <div>
      <Navbar />
      {/* Animated container wrapper */}
      <div className="view-transition-enter-active">
        {renderView()}
      </div>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
