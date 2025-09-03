import React, { useState } from 'react';
import { OnboardingFlow } from './components/OnboardingFlow';
import { MobileApp } from './components/MobileApp';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<'onboarding' | 'mobile' | 'admin'>('onboarding');
  const [userRole, setUserRole] = useState<'citizen' | 'volunteer' | 'admin'>('citizen');

  const handleOnboardingComplete = (role: 'citizen' | 'volunteer' | 'admin') => {
    setUserRole(role);
    if (role === 'admin') {
      setCurrentView('admin');
    } else {
      setCurrentView('mobile');
    }
  };

  const switchToAdmin = () => setCurrentView('admin');
  const switchToMobile = () => setCurrentView('mobile');

  return (
    <div className="min-h-screen bg-background">
      {currentView === 'onboarding' && (
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      )}
      {currentView === 'mobile' && (
        <MobileApp 
          userRole={userRole} 
          onSwitchToAdmin={userRole === 'admin' ? switchToAdmin : undefined}
        />
      )}
      {currentView === 'admin' && (
        <AdminDashboard onSwitchToMobile={switchToMobile} />
      )}
    </div>
  );
}