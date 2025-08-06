import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '@mantine/core';
import { Welcome } from './Welcome';
import { ChatLayout } from './ChatLayout';
import { useXMTP } from '@/contexts/XMTPContext';

export const App: React.FC = () => {
  const { client } = useXMTP();

  return (
    <Router>
      <AppShell>
        <Routes>
          <Route
            path="/"
            element={client ? <Navigate to="/chat" replace /> : <Welcome />}
          />
          <Route
            path="/chat/*"
            element={client ? <ChatLayout /> : <Navigate to="/" replace />}
          />
        </Routes>
      </AppShell>
    </Router>
  );
};
