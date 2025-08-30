import React from 'react';
import { Layout } from './layout/Layout';
import { HomeDashboard } from './components/HomeDashboard';

const App: React.FC = () => {
  return (
    <Layout>
      <HomeDashboard />
    </Layout>
  );
};

export default App;
