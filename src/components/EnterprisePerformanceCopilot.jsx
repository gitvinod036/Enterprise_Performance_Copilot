export default function EnterprisePerformanceCopilot() {
  const kpis = [
    { title: 'Revenue Leakage', value: '$4.2M', trend: '-18%', status: 'Improving' },
    { title: 'SLA Compliance', value: '92%', trend: '+6%', status: 'Stable' },
    { title: 'Gross Margin', value: '24.5%', trend: '+3.2%', status: 'Improving' },
    { title: 'Resource Utilization', value: '81%', trend: '+12%', status: 'Optimized' },
  ];

  const projects = [
    {
      name: 'Project Phoenix',
      client: 'Healthcare Enterprise',
      risk: 'High',
      sla: 'At Risk',
      utilization: '96%',
      ai: 'Potential SLA breach in 7 days due to overloaded QA resources.',
    },
    {
      name: 'Project Atlas',
      client: 'BFSI Client',
      risk: 'Medium',
      sla: 'Stable',
      utilization: '84%',
      ai: 'Margin improvement opportunity identified through resource optimization.',
    },
    {
      name: 'Project Nova',
      client: 'Retail Chain',
      risk: 'Low',
      sla: 'Healthy',
      utilization: '76%',
      ai: 'Strong delivery performance with low escalation probability.',
    },
  ];

  const revenueInsights = [
    'Proposal turnaround reduced from 5 days to 2 days.',
    'Healthcare vertical conversion probability increased by 14%.',
    'AI identified pricing inconsistencies in 3 active deals.',
  ];

  const marginActions = [
    'Reallocate 12 Java resources from Bench Pool to Project Atlas.',
    'Reduce contractor dependency in Infra Operations by 8%.',
    'Optimize support shift scheduling to save $180K annually.',
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-3xl p-8 shadow-2xl">
          <h1 className="text-4xl font-bold mb-2">Enterprise Performance Copilot</h1>
          <p className="text-lg opacity-90">
            AI + GenAI + RAG powered enterprise operations intelligence platform
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
            {kpis.map((kpi, index) => (
              <div key={index} className="bg-white/10 backdrop-blur rounded-2xl p-5 border border-white/20">
                <div className="text-sm opacity-80">{kpi.title}</div>
                <div className="text-3xl font-bold mt-2">{kpi.value}</div>
                <div className="flex justify-between mt-3 text-sm">
                  <span>{kpi.trend}</span>
                  <span>{kpi.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-5">Revenue Intelligence</h2>

            <div className="space-y-4">
              <div className="border rounded-2xl p-4 bg-blue-50">
                <div className="font-semibold">AI Proposal Generator</div>
                <div className="text-sm text-gray-600 mt-1">
                  Generate winning proposals using historical deal intelligence.
                </div>
              </div>

              <div className="border rounded-2xl p-4 bg-green-50">
                <div className="font-semibold">Deal Risk Scoring</div>
                <div className="text-sm text-gray-600 mt-1">
                  7 active deals flagged for pricing or approval delays.
                </div>
              </div>

              <div className="mt-6">
                <div className="font-semibold mb-3">AI Insights</div>
                <ul className="space-y-2 text-sm text-gray-700">
                  {revenueInsights.map((item, idx) => (
                    <li key={idx} className="bg-gray-100 rounded-xl p-3">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-5">Delivery Excellence</h2>

            <div className="space-y-4">
              {projects.map((project, idx) => (
                <div key={idx} className="border rounded-2xl p-4 hover:shadow-md transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-lg">{project.name}</div>
                      <div className="text-sm text-gray-500">{project.client}</div>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        project.risk === 'High'
                          ? 'bg-red-100 text-red-700'
                          : project.risk === 'Medium'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {project.risk}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
                    <div>
                      <div className="text-gray-500">SLA Status</div>
                      <div className="font-medium">{project.sla}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">Utilization</div>
                      <div className="font-medium">{project.utilization}</div>
                    </div>
                  </div>

                  <div className="mt-4 bg-gray-100 rounded-xl p-3 text-sm text-gray-700">
                    <strong>AI Alert:</strong> {project.ai}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-5">Margin Optimization</h2>

            <div className="space-y-4">
              <div className="bg-indigo-50 rounded-2xl p-5 border">
                <div className="text-sm text-gray-600">Predicted Margin Improvement</div>
                <div className="text-4xl font-bold text-indigo-700 mt-2">+4.1%</div>
                <div className="text-sm mt-2 text-gray-600">
                  Based on AI-driven staffing and utilization recommendations.
                </div>
              </div>

              <div>
                <div className="font-semibold mb-3">Recommended Actions</div>
                <div className="space-y-3">
                  {marginActions.map((action, idx) => (
                    <div key={idx} className="bg-gray-100 rounded-xl p-4 text-sm text-gray-700">
                      {action}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 rounded-2xl p-4 border mt-5">
                <div className="font-semibold">AI Forecast</div>
                <div className="text-sm text-gray-700 mt-2">
                  Operational cost reduction projected at $1.2M annually.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-3xl font-bold">Executive Command Center</h2>
              <p className="text-gray-500 mt-1">
                Unified visibility across revenue, delivery, and profitability
              </p>
            </div>

            <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-2xl font-medium shadow-lg transition-all">
              Generate AI Executive Summary
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border rounded-2xl p-5 bg-red-50">
              <div className="text-lg font-semibold">Revenue Risk</div>
              <div className="text-4xl font-bold mt-3 text-red-600">$3.8M</div>
              <div className="mt-2 text-sm text-gray-600">
                Potential revenue leakage identified in delayed proposal cycles.
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-yellow-50">
              <div className="text-lg font-semibold">Delivery Escalations</div>
              <div className="text-4xl font-bold mt-3 text-yellow-700">12</div>
              <div className="mt-2 text-sm text-gray-600">
                Active delivery escalations requiring leadership intervention.
              </div>
            </div>

            <div className="border rounded-2xl p-5 bg-green-50">
              <div className="text-lg font-semibold">Profitability Outlook</div>
              <div className="text-4xl font-bold mt-3 text-green-700">Positive</div>
              <div className="mt-2 text-sm text-gray-600">
                AI predicts improved operating margins next quarter.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
