'use client';

import { FC } from 'react';

const ModelRouting: FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Model Routing System</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Model Tiers</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left">Tier</th>
                <th className="px-6 py-3 text-left">Model</th>
                <th className="px-6 py-3 text-left">Use Cases</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
              <tr>
                <td className="px-6 py-4">T1 (High)</td>
                <td className="px-6 py-4">Claude 3.5 Sonnet</td>
                <td className="px-6 py-4">Dispatcher, Complex reasoning, System design</td>
              </tr>
              <tr>
                <td className="px-6 py-4">T2 (Mid)</td>
                <td className="px-6 py-4">GPT-4</td>
                <td className="px-6 py-4">General tasks, Research, Analysis</td>
              </tr>
              <tr>
                <td className="px-6 py-4">T3 (Low)</td>
                <td className="px-6 py-4">GPT-3.5</td>
                <td className="px-6 py-4">Simple queries, Data formatting</td>
              </tr>
              <tr>
                <td className="px-6 py-4">Special</td>
                <td className="px-6 py-4">gpt-5.3-codex</td>
                <td className="px-6 py-4">Code generation, File operations</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Classification Logic</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            Tasks are classified based on multiple factors:
          </p>
          <ul className="list-disc pl-6 mb-6">
            <li>Complexity score (1-10)</li>
            <li>Required tools and capabilities</li>
            <li>Context length and dependencies</li>
            <li>Previous task history</li>
          </ul>
          
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
            <code className="text-sm block">
              {`// Task classification example
function classifyTask(task) {
  const score = calculateComplexity(task);
  const tools = analyzeRequiredTools(task);
  
  if (score >= 8 || tools.includes('system_critical')) {
    return 'T1';
  } else if (score >= 5 || tools.length > 3) {
    return 'T2';
  } else {
    return 'T3';
  }
}`}
            </code>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Budget Downgrade Rules</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            The system implements automatic model downgrading based on:
          </p>
          
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg mb-6">
            <h3 className="text-xl font-medium mb-3">Downgrade Triggers</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>API rate limits approaching threshold</li>
              <li>Budget consumption above daily target</li>
              <li>High queue length with lower priority tasks</li>
              <li>Failed requests with higher tier models</li>
            </ul>

            <h3 className="text-xl font-medium mb-3">Downgrade Process</h3>
            <ol className="list-decimal pl-6">
              <li>Identify non-critical tasks</li>
              <li>Check task complexity requirements</li>
              <li>Verify lower tier model capabilities</li>
              <li>Apply gradual downgrade if possible</li>
            </ol>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-4">
            <code className="text-sm block">
              {`// Budget management logic
const budgetRules = {
  daily_limit: 1000,
  warning_threshold: 0.8,
  downgrade_threshold: 0.9,
  
  checkBudget: (usage) => {
    if (usage > daily_limit * downgrade_threshold) {
      return 'FORCE_DOWNGRADE';
    } else if (usage > daily_limit * warning_threshold) {
      return 'SUGGEST_DOWNGRADE';
    }
    return 'NORMAL';
  }
}`}
            </code>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Build/Deploy Upgrade Rules</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            For build and deployment tasks, the system implements special routing rules:
          </p>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
            <code className="text-sm block">
              {`// Build/Deploy upgrade logic
const buildDeployRules = {
  // Always route to T1 for:
  criticalPaths: [
    'src/core/',
    'config/',
    'deployment/'
  ],
  
  // Route based on file type
  fileTypeRouting: {
    'dockerfile': 'T1',
    'yaml': 'T1',
    'static': 'T3'
  }
}`}
            </code>
          </div>

          <ul className="list-disc pl-6 mb-4">
            <li>Critical path changes always use T1 models</li>
            <li>Configuration files require higher tier verification</li>
            <li>Static asset changes can use lower tiers</li>
            <li>Deployment scripts get automatic upgrades</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Model Pinning</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            Certain tasks require specific models to be pinned for consistency:
          </p>

          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg mb-6">
            <h3 className="text-xl font-medium mb-3">Pinning Rules</h3>
            <ul className="list-disc pl-6">
              <li>System-critical operations pin to Claude 3.5 Sonnet</li>
              <li>Code generation tasks pin to gpt-5.3-codex</li>
              <li>Multi-phase tasks maintain model consistency</li>
              <li>User can explicitly request model pinning</li>
            </ul>
          </div>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
            <code className="text-sm block">
              {`// Model pinning configuration
const pinnedTasks = {
  'system_update': {
    model: 'claude-3.5-sonnet',
    reason: 'Critical system operation'
  },
  'code_generation': {
    model: 'gpt-5.3-codex',
    reason: 'Specialized coding capabilities'
  },
  'multi_phase_project': {
    model: 'gpt-4',
    reason: 'Consistency across phases'
  }
}`}
            </code>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ModelRouting;