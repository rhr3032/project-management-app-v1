'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft, ExternalLink } from 'lucide-react';
import { Project } from '@/types';
import { StatusBadge, TypeBadge, PriorityBadge, EffortBadge } from '@/components/badges';

export default function ProjectDetailsPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProject() {
      try {
        const res = await fetch(`/api/projects?id=${projectId}`);
        const projects: Project[] = await res.json();
        const found = projects.find(p => p.id === projectId);
        setProject(found || null);
      } catch (error) {
        console.error('Failed to fetch project:', error);
      } finally {
        setLoading(false);
      }
    }

    if (projectId) {
      fetchProject();
    }
  }, [projectId]);

  if (loading) return <div className="p-8">Loading...</div>;
  if (!project) return <div className="p-8">Project not found</div>;

  return (
    <div className="p-8 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/projects">
          <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
            <ChevronLeft size={20} />
          </button>
        </Link>
        <h1 className="text-3xl font-bold text-foreground">{project.name}</h1>
      </div>

      <div className="max-w-4xl space-y-6">
        {/* Project Info Card */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-sm font-semibold text-muted-foreground mb-3">PROJECT INFO</h2>
              <div className="flex items-center gap-2 flex-wrap">
                <TypeBadge type={project.type} />
                <StatusBadge status={project.status} />
                <PriorityBadge priority={project.priority} />
                <EffortBadge effort={project.effort} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Owner</p>
              <p className="font-medium text-foreground">{project.owner}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Company</p>
              <p className="font-medium text-foreground">{project.company}</p>
            </div>
          </div>
        </div>

        {/* Dates Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">DATES</h2>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Start Date</p>
              <p className="font-medium text-foreground">{new Date(project.startDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">End Date</p>
              <p className="font-medium text-foreground">{new Date(project.endDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Deadline</p>
              <p className="font-medium text-foreground">{new Date(project.deadline).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Client Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">CLIENT</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Client Name</p>
              <p className="font-medium text-foreground">{project.clientName}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-2">Email / Phone</p>
              <p className="font-medium text-foreground">{project.clientEmail}</p>
            </div>
          </div>
        </div>

        {/* Links Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">LINKS</h2>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground mb-2">Preview Link</p>
              {project.previewLink ? (
                <a
                  href={project.previewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline flex items-center gap-2"
                >
                  {project.previewLink}
                  <ExternalLink size={14} />
                </a>
              ) : (
                <p className="text-sm text-muted-foreground">No preview link</p>
              )}
            </div>

            <div>
              <p className="text-xs text-muted-foreground mb-3">Resource Links</p>
              {project.resourceLinks && project.resourceLinks.length > 0 ? (
                <div className="space-y-2">
                  {project.resourceLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-primary hover:underline flex items-center gap-2"
                    >
                      {link.title}
                      <ExternalLink size={14} />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No resource links yet. Click &quot;Add Link&quot; to add one.</p>
              )}
            </div>
          </div>
        </div>

        {/* Project Strategy Section */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-sm font-semibold text-muted-foreground mb-6">PROJECT STRATEGY</h2>

          <div className="space-y-6">
            {project.shortOverview && (
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Short Overview</p>
                <p className="text-sm text-muted-foreground bg-background p-3 rounded-lg">{project.shortOverview}</p>
              </div>
            )}

            {project.businessGoal && (
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Business Goal</p>
                <p className="text-sm text-muted-foreground bg-background p-3 rounded-lg">{project.businessGoal}</p>
              </div>
            )}

            {project.targetAudience && (
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Target Audience</p>
                <p className="text-sm text-muted-foreground bg-background p-3 rounded-lg">{project.targetAudience}</p>
              </div>
            )}

            {project.competitors && (
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Competitors</p>
                <p className="text-sm text-muted-foreground bg-background p-3 rounded-lg">{project.competitors}</p>
              </div>
            )}
          </div>
        </div>

        {/* Tags Section */}
        {project.tags && project.tags.length > 0 && (
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-sm font-semibold text-muted-foreground mb-4">TAGS</h2>
            <div className="flex items-center gap-2 flex-wrap">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
