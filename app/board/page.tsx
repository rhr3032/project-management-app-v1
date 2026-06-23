'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Project, ProjectStatus } from '@/types';
import { TypeBadge, PriorityBadge, EffortBadge } from '@/components/badges';
import { Calendar, User } from 'lucide-react';

const statuses: ProjectStatus[] = ['Planning', 'In Progress', 'Review', 'On Hold', 'Completed'];

const statusConfig: Record<ProjectStatus, { bg: string; text: string; count: number }> = {
  'Planning': { bg: 'bg-blue-100', text: 'text-blue-700', count: 0 },
  'In Progress': { bg: 'bg-orange-100', text: 'text-orange-700', count: 0 },
  'Review': { bg: 'bg-purple-100', text: 'text-purple-700', count: 0 },
  'On Hold': { bg: 'bg-gray-100', text: 'text-gray-700', count: 0 },
  'Completed': { bg: 'bg-green-100', text: 'text-green-700', count: 0 },
};

export default function BoardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [projectsByStatus, setProjectsByStatus] = useState<Record<ProjectStatus, Project[]>>({
    'Planning': [],
    'In Progress': [],
    'Review': [],
    'On Hold': [],
    'Completed': [],
  });

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch('/api/projects');
        const data: Project[] = await res.json();
        setProjects(data);

        // Group by status
        const grouped: Record<ProjectStatus, Project[]> = {
          'Planning': [],
          'In Progress': [],
          'Review': [],
          'On Hold': [],
          'Completed': [],
        };

        data.forEach(project => {
          if (grouped[project.status]) {
            grouped[project.status].push(project);
          }
        });

        setProjectsByStatus(grouped);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  if (loading) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Board</h1>
          <p className="text-muted-foreground mt-1">Projects organized by status</p>
        </div>
        <Link href="/projects/new">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Plus size={16} className="mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-5 gap-6 overflow-x-auto pb-8">
        {statuses.map(status => {
          const config = statusConfig[status];
          const statusProjects = projectsByStatus[status];

          return (
            <div key={status} className="min-w-96 flex flex-col">
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h2 className={`px-3 py-1 rounded text-xs font-medium ${config.bg} ${config.text}`}>
                    {status}
                  </h2>
                  <span className="text-xs font-medium text-muted-foreground">{statusProjects.length}</span>
                </div>
              </div>

              {/* Cards Container */}
              <div className="flex-1 space-y-3 bg-secondary rounded-lg p-4 min-h-96">
                {statusProjects.length === 0 ? (
                  <div className="text-sm text-muted-foreground text-center py-8">No projects here</div>
                ) : (
                  statusProjects.map(project => (
                    <Link key={project.id} href={`/projects/${project.id}`}>
                      <div className="bg-card border border-border rounded-lg p-4 hover:border-primary/50 cursor-pointer transition-colors">
                        <h3 className="font-medium text-foreground text-sm mb-2 line-clamp-2">
                          {project.name}
                        </h3>

                        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                          {project.description}
                        </p>

                        <div className="flex items-center gap-2 flex-wrap mb-3">
                          <TypeBadge type={project.type} />
                          <PriorityBadge priority={project.priority} />
                          <EffortBadge effort={project.effort} />
                        </div>

                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User size={12} />
                            <span>{project.owner}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar size={12} />
                            <span>{new Date(project.deadline).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
