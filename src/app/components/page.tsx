'use client';

import { FC } from 'react';

const ComponentArchitecture: FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Component Architecture</h1>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Dispatcher</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            The Dispatcher is the central orchestrator of the Hachi system, powered by Claude 3.5 Sonnet.
            It handles the following key responsibilities:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Message reception and initial processing</li>
            <li>Task decomposition into subtasks</li>
            <li>Worker allocation and spawning</li>
            <li>Result synthesis and response generation</li>
          </ul>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-4">
            <code className="text-sm">
              {`// Example Dispatcher task decomposition
const taskPhases = {
  research: ['web_search', 'web_fetch'],
  planning: ['analyze_requirements', 'create_subtasks'],
  execution: ['spawn_workers', 'monitor_progress'],
  synthesis: ['collect_results', 'generate_response']
};`}
            </code>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Workers</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            Workers are specialized AI agents that execute specific subtasks. They are managed by the
            SubagentManager and can run up to 12 concurrent instances. Each worker:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Has access to a defined set of tools</li>
            <li>Operates within a specific scope and context</li>
            <li>Reports progress through the MessageBus</li>
            <li>Can be routed to different models based on task complexity</li>
          </ul>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-4">
            <pre className="text-sm">
              {`// Worker execution context
{
  workspace: "/home/geonu/hachi",
  available_tools: ["read_file", "write_file", "exec", "web_search"],
  skill_paths: ["/home/geonu/hachi/skills/"],
  memory_path: "/home/geonu/hachi/memory/"
}`}
            </pre>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Codex Pipeline</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            The Codex pipeline is a specialized component for handling code-related tasks using gpt-5.3-codex.
            It provides:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Code generation and modification</li>
            <li>Syntax validation</li>
            <li>File system operations</li>
            <li>Build and deployment scripts</li>
          </ul>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-4">
            <code className="text-sm">
              {`// Codex execution policy
1. Try Codex first for coding tasks
2. Preferred command pattern:
   codex exec --skip-git-repo-check "<task description>"
3. Fallback to native execution if Codex fails
4. Keep outputs deterministic and implementation-focused`}
            </code>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">MessageBus</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            The MessageBus is implemented in Python and provides message routing through different lanes.
            Key features include:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Asynchronous message handling</li>
            <li>Priority-based message queuing</li>
            <li>Message type validation</li>
            <li>Error handling and recovery</li>
          </ul>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-4">
            <code className="text-sm">
              {`// MessageBus lane types
enum MessageLane {
  INBOUND,      // User messages via Telegram
  WORKER,       // Worker status and results
  TOOL,         // Tool execution requests/results
  PHASE,        // Phase chain orchestration
  SYSTEM        // Internal system messages
}`}
            </code>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">SubagentManager</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            The SubagentManager handles worker lifecycle management, including:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Worker spawning and initialization</li>
            <li>Resource allocation and monitoring</li>
            <li>Worker health checks</li>
            <li>Graceful shutdown and cleanup</li>
          </ul>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-4">
            <code className="text-sm">
              {`// Worker pool management
class SubagentManager:
    max_workers = 12
    active_workers = {}
    
    def spawn_worker(self, task_config):
        # Worker initialization logic
        
    def monitor_workers(self):
        # Health check and resource monitoring
        
    def cleanup_worker(self, worker_id):
        # Graceful shutdown and resource cleanup`}
            </code>
          </div>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">PhaseChain</h2>
        <div className="prose dark:prose-invert max-w-none">
          <p className="mb-4">
            The PhaseChain component orchestrates sequential and parallel task phases:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li>Phase dependency management</li>
            <li>Parallel execution coordination</li>
            <li>Progress tracking</li>
            <li>Result aggregation</li>
          </ul>
          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-4">
            <code className="text-sm">
              {`// PhaseChain fields
{
  current_parallel_ids: string[],
  current_parallel_results: Map<string, any>,
  phase_status: {
    completed: string[],
    pending: string[],
    failed: string[]
  }
}`}
            </code>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComponentArchitecture;