import { ExternalLink, FileText, Video, BookOpen, Github, Wrench } from 'lucide-react';
import type { Resource } from '../../types/course';

const typeIcons: Record<string, React.ElementType> = {
  docs: FileText,
  article: ExternalLink,
  video: Video,
  book: BookOpen,
  repo: Github,
  tool: Wrench,
};

export function ResourceLink({ resource }: { resource: Resource }) {
  const Icon = typeIcons[resource.type] || ExternalLink;
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-800/40 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/70 transition-all group text-sm"
    >
      <Icon size={14} className="text-slate-500 group-hover:text-blue-400 shrink-0 transition-colors" />
      <span className="text-slate-300 group-hover:text-slate-100 transition-colors truncate">
        {resource.title}
      </span>
      <ExternalLink size={12} className="text-slate-600 ml-auto shrink-0" />
    </a>
  );
}
