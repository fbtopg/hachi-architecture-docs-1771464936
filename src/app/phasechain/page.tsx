'use client';

import { useState } from 'react';

export default function PhaseChainPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Phase Chain Pipeline</h1>
      
      <div className="space-y-12">
        {/* Overview Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">PhaseChain Overview</h2>
          <p className="mb-4">
            The PhaseChain is a critical component in Hachi&apos;s architecture that handles sequential and parallel phase orchestration.
            It manages the execution flow of tasks, handles parallel groups, and provides context injection between phases.
          </p>
          
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold mb-3">Key Components</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Sequential phase tracking</li>
              <li>Parallel phase execution</li>
              <li>Context injection system</li>
              <li>Deploy restriction handling</li>
              <li>Phase completion verification</li>
            </ul>
          </div>
        </section>

        {/* Data Structure Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">PhaseChain Dataclass</h2>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>{`class PhaseChain:
    current_phase: int
    total_phases: int
    current_parallel_ids: List[str]
    current_parallel_results: Dict[str, Any]
    context: Dict[str, Any]
    
    def __init__(self):
        self.current_phase = 0
        self.total_phases = 0
        self.current_parallel_ids = []
        self.current_parallel_results = {}
        self.context = {}`}</code>
          </pre>
          <p className="mt-4">
            The PhaseChain dataclass maintains the state of task execution, tracking both sequential and parallel phases.
            Recent updates (27.3) added current_parallel_ids and current_parallel_results fields to support parallel content workers.
          </p>
        </section>

        {/* Execution Flow Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Execution Flow</h2>
          <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Phase</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Action</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Context</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">Initialization</td>
                  <td className="px-6 py-4">Setup phase chain and context</td>
                  <td className="px-6 py-4">Empty context dictionary</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">Task Analysis</td>
                  <td className="px-6 py-4">Scout evaluates parallel potential</td>
                  <td className="px-6 py-4">Task metadata</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">Worker Assignment</td>
                  <td className="px-6 py-4">Parallel group tagging</td>
                  <td className="px-6 py-4">Worker IDs and groups</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap">Execution</td>
                  <td className="px-6 py-4">Run tasks with wait-for-all</td>
                  <td className="px-6 py-4">Combined results</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Parallel Groups Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Parallel Groups</h2>
          <p className="mb-4">
            The parallel groups feature was introduced in patch 27.3 to enable content workers to run simultaneously within the phase chain.
          </p>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>{`# Parallel Group Implementation
class ParallelGroup:
    def __init__(self, group_id: str):
        self.group_id = group_id
        self.workers = []
        self.status = "pending"
    
    async def execute(self):
        tasks = [worker.run() for worker in self.workers]
        results = await asyncio.gather(*tasks)
        return self.combine_results(results)

# Usage Example
parallel_group = ParallelGroup("content-workers")
parallel_group.workers = [worker1, worker2]
results = await parallel_group.execute()`}</code>
          </pre>
        </section>

        {/* Context Injection Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Context Injection</h2>
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Context Flow</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Initial context from scout directives</li>
              <li>Worker results added to phase context</li>
              <li>Parallel group results combined</li>
              <li>Context passed to next phase</li>
              <li>Final synthesis includes all context</li>
            </ol>
          </div>
        </section>

        {/* Deploy Restrictions Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Deploy Restrictions</h2>
          <p className="mb-4">
            PhaseChain implements deploy restrictions to ensure safe and controlled deployment of changes.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Pre-deploy Checks</h3>
              <ul className="list-disc pl-4">
                <li>File validation complete</li>
                <li>All phases successful</li>
                <li>No incomplete placeholders</li>
                <li>Required tests passed</li>
              </ul>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Safety Measures</h3>
              <ul className="list-disc pl-4">
                <li>Rollback points created</li>
                <li>Deploy failure detection</li>
                <li>Automatic retry on failure</li>
                <li>Status reporting</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}