import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import AuthPage from './pages/AuthPage'; 
import Step1 from './pages/Step1';
import PersonalDataPage from './pages/PersonalDataPage';
import GoalPage from './pages/GoalPage';
import TargetZonePage from './pages/TargetZonePage';
import ActivityPage from './pages/ActivityPage';
import SuccessPage from './pages/SuccessPage';
import SignInPage from './pages/SignInPage';
import DashboardPage from './pages/DashboardPage';
import { UserProvider } from './pages/UserContext';
import CoachDashboard from './pages/CoachDashboard';

function App() {
  return (
    <UserProvider>
    <Router>
      <Routes>
        <Route path="/" element={<WelcomeNavigation />} />
        
        {}
        <Route path="/auth" element={<AuthNavigation />} />

        {}
        <Route path="/personal-data" element={<PersonalDataNavigation />} />

        <Route path="/goal" element={<GoalPage />} />

        <Route path="/target-zone" element={<TargetZonePage />} />

        <Route path="/activity" element={<ActivityPage />} />

        <Route path="/success" element={<SuccessPage />} />

        <Route path="/signin" element={<SignInPage />} />

        <Route path="/dashboard" element={<DashboardPage />} />

        <Route path="/coach-dashboard" element={<CoachDashboard />} />
        
        <Route path="/step1" element={<Step1 />} />
      </Routes>
    </Router>
    </UserProvider>
  );
}


function WelcomeNavigation() {
  const navigate = useNavigate();
  return <WelcomePage onNext={() => navigate('/auth')} />;
}

function AuthNavigation() {
  const navigate = useNavigate();
  return <AuthPage onSignUp={() => navigate('/personal-data')} />;
}

function PersonalDataNavigation() {
  const navigate = useNavigate();
  return <PersonalDataPage onNext={() => navigate('/goal')} />;
}

export default App;