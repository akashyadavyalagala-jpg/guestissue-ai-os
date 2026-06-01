import React, { useState } from 'react';
import PremiumLayout from './components/layout/PremiumLayout';

// New OS Modules
import CommandCenter from './components/screens/CommandCenter';
import ComplaintIntelligence from './components/screens/ComplaintIntelligence';
import TaskOperations from './components/screens/TaskOperations';
import GuestRecovery from './components/screens/GuestRecovery';
import PredictiveInsights from './components/screens/PredictiveInsights';
import ExecutiveAnalytics from './components/screens/ExecutiveAnalytics';
import AICopilot from './components/screens/AICopilot';

function App() {
  const [currentModule, setCurrentModule] = useState('command_center');

  const renderModule = () => {
    switch (currentModule) {
      case 'command_center':
        return <CommandCenter />;
      case 'intelligence':
        return <ComplaintIntelligence />;
      case 'tasks':
        return <TaskOperations />;
      case 'recovery':
        return <GuestRecovery />;
      case 'insights':
        return <PredictiveInsights />;
      case 'analytics':
        return <ExecutiveAnalytics />;
      case 'copilot':
        return <AICopilot />;
      default:
        return <CommandCenter />;
    }
  };

  return (
    <PremiumLayout currentModule={currentModule} setCurrentModule={setCurrentModule}>
      {renderModule()}
    </PremiumLayout>
  );
}

export default App;
