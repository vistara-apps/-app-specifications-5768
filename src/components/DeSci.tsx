import { useState } from 'react'
import { Microscope, Cpu, Database, Award, Clock, Users } from 'lucide-react'

interface DeSciProject {
  id: string
  name: string
  description: string
  category: 'compute' | 'data'
  participants: number
  reward: string
  duration: string
  progress: number
}

export function DeSci() {
  const [projects] = useState<DeSciProject[]>([
    {
      id: '1',
      name: 'Protein Folding Research',
      description: 'Contribute computing power to simulate protein structures for drug discovery',
      category: 'compute',
      participants: 1247,
      reward: '50 ABS/hour',
      duration: 'Ongoing',
      progress: 67,
    },
    {
      id: '2',
      name: 'Climate Data Analysis',
      description: 'Share environmental sensor data to improve climate prediction models',
      category: 'data',
      participants: 892,
      reward: '100 ABS/dataset',
      duration: '6 months',
      progress: 45,
    },
    {
      id: '3',
      name: 'AI Model Training',
      description: 'Provide computational resources for training next-gen AI models',
      category: 'compute',
      participants: 2156,
      reward: '75 ABS/hour',
      duration: 'Ongoing',
      progress: 82,
    },
  ])

  const [contributions, setContributions] = useState([
    { project: 'Protein Folding Research', hours: 12.5, earned: '625 ABS', date: '2024-01-15' },
    { project: 'AI Model Training', hours: 8.0, earned: '600 ABS', date: '2024-01-14' },
  ])

  const [showContributeModal, setShowContributeModal] = useState(false)
  const [selectedProject, setSelectedProject] = useState<DeSciProject | null>(null)
  const [contributionAmount, setContributionAmount] = useState('')

  const handleContribute = () => {
    if (!selectedProject || !contributionAmount) return

    const newContribution = {
      project: selectedProject.name,
      hours: parseFloat(contributionAmount),
      earned: `${parseFloat(contributionAmount) * 50} ABS`,
      date: new Date().toISOString().split('T')[0],
    }

    setContributions([newContribution, ...contributions])
    setShowContributeModal(false)
    setSelectedProject(null)
    setContributionAmount('')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">DeSci Contributions</h1>
        <p className="text-text-secondary">Earn rewards by contributing to decentralized scientific research</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-surface bg-surface/50 p-6 backdrop-blur-sm card-glow">
          <p className="text-sm text-text-secondary mb-1">Total Earned</p>
          <p className="text-2xl font-bold text-accent">1,225 ABS</p>
        </div>
        <div className="rounded-lg border border-surface bg-surface/50 p-6 backdrop-blur-sm card-glow">
          <p className="text-sm text-text-secondary mb-1">Hours Contributed</p>
          <p className="text-2xl font-bold">20.5</p>
        </div>
        <div className="rounded-lg border border-surface bg-surface/50 p-6 backdrop-blur-sm card-glow">
          <p className="text-sm text-text-secondary mb-1">Active Projects</p>
          <p className="text-2xl font-bold">2</p>
        </div>
      </div>

      {/* Available Projects */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Available Projects</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border border-surface bg-surface/50 p-6 backdrop-blur-sm hover:border-primary/30 transition-all card-glow"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`rounded-lg p-3 ${
                  project.category === 'compute' ? 'bg-blue-500/10' : 'bg-purple-500/10'
                }`}>
                  {project.category === 'compute' ? (
                    <Cpu className="h-6 w-6 text-blue-400" />
                  ) : (
                    <Database className="h-6 w-6 text-purple-400" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1">{project.name}</h3>
                  <p className="text-sm text-text-secondary mb-3">{project.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-surface overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent to-primary transition-all"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm mb-4">
                    <span className="flex items-center gap-1 text-text-secondary">
                      <Users className="h-4 w-4" />
                      {project.participants.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1 text-text-secondary">
                      <Clock className="h-4 w-4" />
                      {project.duration}
                    </span>
                    <span className="flex items-center gap-1 text-accent font-medium">
                      <Award className="h-4 w-4" />
                      {project.reward}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedProject(project)
                      setShowContributeModal(true)
                    }}
                    className="w-full rounded-lg bg-gradient-to-r from-accent to-primary px-4 py-2 text-sm font-medium text-bg shadow-button transition-all hover:shadow-glow"
                  >
                    Contribute Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contribution History */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Your Contributions</h2>
        <div className="rounded-xl border border-surface bg-surface/50 backdrop-blur-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-surface">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Project
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Hours
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Earned
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface">
                {contributions.map((contribution, index) => (
                  <tr key={index} className="hover:bg-surface/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {contribution.project}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                      {contribution.hours}h
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-accent font-medium">
                      {contribution.earned}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                      {contribution.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Contribute Modal */}
      {showContributeModal && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl border border-surface bg-surface/95 p-6 shadow-card">
            <h2 className="text-2xl font-bold mb-4">Contribute to Project</h2>
            
            <div className="space-y-4">
              <div className="rounded-lg bg-bg p-4">
                <h3 className="font-semibold mb-1">{selectedProject.name}</h3>
                <p className="text-sm text-text-secondary">{selectedProject.description}</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {selectedProject.category === 'compute' ? 'Compute Hours' : 'Data Sets'}
                </label>
                <input
                  type="number"
                  value={contributionAmount}
                  onChange={(e) => setContributionAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full rounded-lg border border-surface bg-bg px-4 py-2 text-text placeholder:text-text-secondary focus:border-accent focus:outline-none"
                />
                <p className="text-xs text-text-secondary mt-1">
                  Estimated reward: {contributionAmount ? `${parseFloat(contributionAmount) * 50} ABS` : '0 ABS'}
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleContribute}
                  className="flex-1 rounded-lg bg-gradient-to-r from-accent to-primary px-4 py-2 text-sm font-medium text-bg shadow-button transition-all hover:shadow-glow"
                >
                  Start Contributing
                </button>
                <button
                  onClick={() => {
                    setShowContributeModal(false)
                    setSelectedProject(null)
                    setContributionAmount('')
                  }}
                  className="flex-1 rounded-lg border border-surface bg-surface px-4 py-2 text-sm font-medium text-text hover:bg-bg transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}