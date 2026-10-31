import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

function GithubIcon({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-1.97c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
    );
}

interface TemplateIntroProps {
    image: string;
    repo: string;
    demo: string;
    name?: string;
}

export default function TemplateIntro({ image, repo, demo, name }: TemplateIntroProps) {
    return (
        <div className="flex flex-col gap-6 my-8 not-prose">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm group">
                <a href={demo} target="_blank" rel="noopener noreferrer" className="block">
                    <img
                        src={image}
                        alt={name || "Template Screenshot"}
                        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                </a>
            </div>

            <div className="flex justify-center">
                <a href={demo} target="_blank" rel="noopener noreferrer" className="text-xl font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 hover:underline">
                    {demo.replace(/^https?:\/\//, '')}
                </a>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
                <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors shadow-sm hover:shadow-md"
                >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                </a>

                <a
                    href={repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg font-medium transition-all shadow-sm hover:shadow-md"
                >
                    <GithubIcon className="w-4 h-4" />
                    View Source
                </a>
            </div>
        </div>
    );
}
