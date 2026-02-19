'use client';

import { useState } from 'react';

export default function CommandsPage() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-8">Operational Commands</h1>

      <div className="space-y-12">
        {/* Overview Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Command Overview</h2>
          <p className="mb-4">
            Hachi provides a comprehensive set of operational commands for system management, monitoring,
            and maintenance. These commands ensure safe operation and proper system state management.
          </p>
          
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold mb-3">Command Categories</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>System Control</li>
              <li>Session Management</li>
              <li>Monitoring and Logging</li>
              <li>Patch Management</li>
              <li>Safety Operations</li>
            </ul>
          </div>
        </section>

        {/* System Restart Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">System Restart Commands</h2>
          <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-lg overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Command</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Usage</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                <tr>
                  <td className="px-6 py-4">systemctl --user restart hachi-gateway</td>
                  <td className="px-6 py-4">Full system restart</td>
                  <td className="px-6 py-4">Clean restart of all components</td>
                </tr>
                <tr>
                  <td className="px-6 py-4">systemctl --user stop hachi-gateway</td>
                  <td className="px-6 py-4">Graceful shutdown</td>
                  <td className="px-6 py-4">Stop system for maintenance</td>
                </tr>
                <tr>
                  <td className="px-6 py-4">systemctl --user start hachi-gateway</td>
                  <td className="px-6 py-4">Start system</td>
                  <td className="px-6 py-4">Initial or post-maintenance start</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Session Management Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Session Management</h2>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto mb-4">
            <code>{`# Clear current session
hachi session clear

# View session status
hachi session status

# Reset worker pool
hachi workers reset

# Clear message queue
hachi queue clear`}</code>
          </pre>
          <p>
            Session management commands help maintain system health by clearing stale states
            and ensuring proper resource cleanup.
          </p>
        </section>

        {/* Log Monitoring Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Log Monitoring</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">View Logs</h3>
              <pre className="overflow-x-auto">
                <code>{`# Watch live logs
journalctl --user -f -u hachi-gateway

# View error logs
journalctl --user -u hachi-gateway -p err

# Last 100 lines
journalctl --user -u hachi-gateway -n 100`}</code>
              </pre>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Log Analysis</h3>
              <pre className="overflow-x-auto">
                <code>{`# Search logs
journalctl --user -u hachi-gateway | grep ERROR

# Export logs
journalctl --user -u hachi-gateway \
  --since today > hachi-logs.txt

# Clear old logs
journalctl --user --vacuum-time=2d`}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Patch Verification Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Patch Verification</h2>
          <p className="mb-4">
            Hachi includes commands for verifying and managing system patches:
          </p>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>{`class PatchVerifier:
    def verify_patch(self, patch_id: str) -> bool:
        # Check patch files
        files_ok = self.verify_files()
        if not files_ok:
            return False
            
        # Test patch functionality
        tests_ok = self.run_tests()
        if not tests_ok:
            return False
            
        # Verify integration
        integration_ok = self.check_integration()
        if not integration_ok:
            return False
            
        return True
        
    def verify_files(self) -> bool:
        required_files = [
            "patch.py",
            "tests/",
            "README.md"
        ]
        return all(
            os.path.exists(f)
            for f in required_files
        )
        
    def run_tests(self) -> bool:
        try:
            subprocess.run(
                ["python", "-m", "pytest", "tests/"],
                check=True
            )
            return True
        except subprocess.CalledProcessError:
            return False`}</code>
          </pre>
        </section>

        {/* Rollback Operations Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Rollback Operations</h2>
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-semibold mb-3">Rollback Process</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Stop the service</li>
              <li>Backup current state</li>
              <li>Restore from backup</li>
              <li>Verify restoration</li>
              <li>Restart service</li>
            </ol>
          </div>
          <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg overflow-x-auto">
            <code>{`# Rollback commands
systemctl --user stop hachi-gateway
cp -r /home/geonu/hachi/backup/27.2 /home/geonu/hachi
systemctl --user start hachi-gateway

# Verify rollback
hachi version
hachi health check`}</code>
          </pre>
        </section>

        {/* Safe Code Reading Section */}
        <section className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-semibold mb-4">Reading Code Safely</h2>
          <p className="mb-4">
            Guidelines for safely examining system code:
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Safe Reading Commands</h3>
            <pre className="overflow-x-auto">
              <code>{`# View specific lines
sed -n '10,20p' loop.py

# Search for patterns
grep -n "class" subagent.py

# Count lines safely
wc -l < loop.py

# View file structure
tree -L 2 /home/geonu/hachi/

# Never use these:
# cat loop.py
# more subagent.py
# less router.py`}</code>
            </pre>
          </div>
          <div className="mt-6 bg-yellow-100 dark:bg-yellow-900 p-4 rounded-lg">
            <h4 className="text-lg font-semibold mb-2">⚠️ Important Notes</h4>
            <ul className="list-disc pl-6">
              <li>Never use cat on core files</li>
              <li>Always use line-specific commands</li>
              <li>Prefer grep with context (-A/-B flags)</li>
              <li>Use version control for diffs</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}