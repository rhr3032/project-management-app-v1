'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, Plus, Bold, Italic, Underline, Strikethrough } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NewProjectPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    type: 'UI/UX Design',
    status: 'Planning',
    priority: 'Medium',
    effort: 'M',
    device: 'M',
    owner: '',
    startDate: '',
    endDate: '',
    deadline: '',
    clientName: '',
    clientEmail: '',
    previewLink: '',
    shortOverview: '',
    businessGoal: '',
    targetAudience: '',
    competitors: '',
    tags: '',
    company: '',
    description: '',
  });
  const [resourceLinks, setResourceLinks] = useState<Array<{ url: string; title: string }>>([]);
  const [newLink, setNewLink] = useState({ url: '', title: '' });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddLink = () => {
    if (newLink.url && newLink.title) {
      setResourceLinks(prev => [...prev, newLink]);
      setNewLink({ url: '', title: '' });
    }
  };

  const handleRemoveLink = (index: number) => {
    setResourceLinks(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          resourceLinks,
          tags: formData.tags.split(',').map(t => t.trim()),
        }),
      });
      if (response.ok) {
        router.push('/projects');
      }
    } catch (error) {
      console.error('Failed to create project:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/projects">
          <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ChevronLeft size={20} />
          </button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground">New Project</h1>
          <p className="text-muted-foreground">Fill in the details to create a new project</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
        {/* Project Info Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">PROJECT INFO</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Project Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="e.g. Redesign Onboarding Flow"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Type <span className="text-red-500">*</span>
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>UI/UX Design</option>
                  <option>Web App</option>
                  <option>Mobile App</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Planning</option>
                  <option>In Progress</option>
                  <option>Review</option>
                  <option>On Hold</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Priority <span className="text-red-500">*</span>
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Effort <span className="text-red-500">*</span>
                </label>
                <select
                  name="effort"
                  value={formData.effort}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option>XS</option>
                  <option>S</option>
                  <option>M</option>
                  <option>L</option>
                  <option>XL</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Device</label>
                <select
                  name="device"
                  value={formData.device}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select...</option>
                  <option>XS</option>
                  <option>M</option>
                  <option>L</option>
                  <option>Desktop</option>
                  <option>Mobile</option>
                  <option>Tablet</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Owner <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="owner"
                value={formData.owner}
                onChange={handleInputChange}
                placeholder="Name"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          </div>
        </div>

        {/* Dates Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">DATES</h2>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Start Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">End Date</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Deadline</label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Client Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">CLIENT</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Client Name</label>
              <input
                type="text"
                name="clientName"
                value={formData.clientName}
                onChange={handleInputChange}
                placeholder="e.g. Acme Corp"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email / Phone</label>
              <input
                type="text"
                name="clientEmail"
                value={formData.clientEmail}
                onChange={handleInputChange}
                placeholder="e.g. hello@acme.com or +1 555 000"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Links Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">LINKS</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Preview Link</label>
              <input
                type="url"
                name="previewLink"
                value={formData.previewLink}
                onChange={handleInputChange}
                placeholder="https://preview.yourproject.com"
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-foreground">Resource Links</label>
                <Button
                  type="button"
                  onClick={handleAddLink}
                  variant="outline"
                  size="sm"
                  className="border-primary text-primary hover:bg-primary/10"
                >
                  <Plus size={14} className="mr-1" />
                  Add Link
                </Button>
              </div>

              {resourceLinks.length === 0 ? (
                <p className="text-sm text-muted-foreground">No resource links yet. Click &quot;Add Link&quot; to add one.</p>
              ) : (
                <div className="space-y-2">
                  {resourceLinks.map((link, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-background p-3 rounded-lg border border-border">
                      <div>
                        <p className="text-sm font-medium text-foreground">{link.title}</p>
                        <p className="text-xs text-muted-foreground">{link.url}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveLink(idx)}
                        className="text-muted-foreground hover:text-red-500"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-3 space-y-2">
                <input
                  type="text"
                  placeholder="Link title"
                  value={newLink.title}
                  onChange={(e) => setNewLink(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
                <input
                  type="url"
                  placeholder="Link URL"
                  value={newLink.url}
                  onChange={(e) => setNewLink(prev => ({ ...prev, url: e.target.value }))}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Project Strategy Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">PROJECT STRATEGY</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Short Overview</label>
              <textarea
                name="shortOverview"
                value={formData.shortOverview}
                onChange={handleInputChange}
                placeholder="A concise 1-2 sentence summary of what this project is and why it matters."
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Business Goal</label>
              <textarea
                name="businessGoal"
                value={formData.businessGoal}
                onChange={handleInputChange}
                placeholder="What business outcome does this project achieve? e.g. Increase conversion by 20%."
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Target Audience</label>
              <textarea
                name="targetAudience"
                value={formData.targetAudience}
                onChange={handleInputChange}
                placeholder="Who is this project designed for? Describe the primary users."
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Competitors (optional)</label>
              <textarea
                name="competitors"
                value={formData.competitors}
                onChange={handleInputChange}
                placeholder="List competing products or alternatives, e.g. Notion, Linear, Asana."
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-20"
              />
            </div>
          </div>
        </div>

        {/* Tags Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">TAGS</h2>

          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleInputChange}
            placeholder="design, mobile, core (comma-separated)"
            className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-4">
          <Link href="/projects">
            <button
              type="button"
              className="px-6 py-2 border border-border rounded-lg text-foreground hover:bg-secondary transition-colors"
            >
              Cancel
            </button>
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create Project'}
          </button>
        </div>
      </form>
    </div>
  );
}
