'use client';

import { FC } from 'react';

const SystemOverview: FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Hachi System Overview</h1>
      
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">What is Hachi?</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-lg mb-4">
            Hachi is a sophisticated multi-agent AI assistant that runs as a systemd user service on WSL2 (Ubuntu).
            It serves as an intelligent interface that processes user messages through Telegram, breaking down complex
            tasks into manageable subtasks and routing them to specialized AI workers.
          </p>
          
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6">
            <h3 className="text-xl font-medium mb-2">Runtime Profile</h3>
            <ul className="list-disc pl-6">
              <li>Host: WSL2 Ubuntu (systemd)</li>
              <li>User: geonu</li>
              <li>Service: hachi-gateway.service (systemd user unit)</li>
              <li>Workspace: /home/geonu/hachi/</li>
              <li>PID file: managed by systemd</li>
              <li>Restart: on-failure</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Architecture Flow</h2>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg">
          <div className="overflow-x-auto">
            <code className="block whitespace-pre text-sm bg-gray-50 dark:bg-gray-800 p-4 rounded">
              Telegram → MessageBus (lanes) → Dispatcher (AgentLoop)
              → Preflight Scout (file stat / task analysis)
              → SubagentManager → Workers (up to 12 concurrent)
              → Tools/Codex → Results back via Bus
              → PhaseChain handler (sequential/parallel phase tracking)
              → Auto-Retry (incomplete detection)
              → Dispatcher synthesizes
            </code>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">MessageBus Lanes</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            The MessageBus is a crucial component that handles message routing between different parts of the system.
            It implements multiple lanes for different types of messages:
          </p>
          <ul className="list-disc pl-6">
            <li>Inbound messages from Telegram</li>
            <li>Inter-component communication</li>
            <li>Worker status updates</li>
            <li>Tool execution results</li>
            <li>Phase chain orchestration messages</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Core Components Table</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left">Component</th>
                <th className="px-6 py-3 text-left">Role</th>
                <th className="px-6 py-3 text-left">Model</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
              <tr>
                <td className="px-6 py-4">Dispatcher</td>
                <td className="px-6 py-4">Receives user messages, plans, spawns workers</td>
                <td className="px-6 py-4">Claude 3.5 Sonnet</td>
              </tr>
              <tr>
                <td className="px-6 py-4">Workers</td>
                <td className="px-6 py-4">Execute subtasks with tools</td>
                <td className="px-6 py-4">Routed by complexity</td>
              </tr>
              <tr>
                <td className="px-6 py-4">Codex</td>
                <td className="px-6 py-4">Specialized coding pipeline</td>
                <td className="px-6 py-4">gpt-5.3-codex</td>
              </tr>
              <tr>
                <td className="px-6 py-4">MessageBus</td>
                <td className="px-6 py-4">Routes messages between components</td>
                <td className="px-6 py-4">Python (lanes)</td>
              </tr>
              <tr>
                <td className="px-6 py-4">SubagentManager</td>
                <td className="px-6 py-4">Spawns, tracks, manages workers</td>
                <td className="px-6 py-4">Python</td>
              </tr>
              <tr>
                <td className="px-6 py-4">Preflight Scout</td>
                <td className="px-6 py-4">Pre-spawn task analysis</td>
                <td className="px-6 py-4">Python (no LLM)</td>
              </tr>
              <tr>
                <td className="px-6 py-4">PhaseChain</td>
                <td className="px-6 py-4">Sequential/parallel phase orchestration</td>
                <td className="px-6 py-4">Python (no LLM)</td>
              </tr>
              <tr>
                <td className="px-6 py-4">Auto-Retry</td>
                <td className="px-6 py-4">Incomplete work detection + retry</td>
                <td className="px-6 py-4">Python (no LLM)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Process Ownership</h2>
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
          <pre className="whitespace-pre-wrap font-mono text-sm">
{`systemd --user
└─ hachi-gateway.service
└─ Python (async)
  ├─ Telegram listener (inbound)
  ├─ MessageBus (routing + lanes)
  ├─ AgentLoop (Dispatcher)
  ├─ SubagentManager (worker pool)
  └─ Codex subprocess pool`}
          </pre>
        </div>
      </section>
    </div>
  );
};

export default SystemOverview;