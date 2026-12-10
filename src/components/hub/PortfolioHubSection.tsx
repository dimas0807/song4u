import React, { useState } from 'react';
import {
  Code2,
  ExternalLink,
  Gamepad2,
  Globe,
  Music,
  Send,
  ShoppingBag,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { BRAND } from '../../data/brandInfo';
import { PORTFOLIO_PROJECTS } from '../../data/hubData';
import type { PortfolioProject, ProjectCategory } from '../../types';

const iconMap = {
  Gamepad2,
  Music,
  Globe,
  ShoppingBag,
  Sparkles,
};

const statusClasses: Record<PortfolioProject['statusTone'], string> = {
  live: 'bg-pink-500/15 text-pink-300 border-pink-500/35',
  active: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
  done: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
};

const filterTabs: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Усі' },
  { id: 'games', label: 'Ігри TikTok' },
  { id: 'sites', label: 'Сайти' },
  { id: 'studio', label: 'Студія' },
];

export const PortfolioHubSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="relative py-7 sm:py-9">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header + Filter Pills */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
              Мої проєкти та сайти
            </h2>
            <p className="text-xs sm:text-sm text-studio-gray-text mt-0.5">
              Портфоліо: гра для TikTok, власна студія та створені вебсайти
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Фільтр проєктів"
            className="inline-flex items-center gap-1 p-1 rounded-2xl bg-white/[0.04] border border-white/10 self-start sm:self-auto"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-purple-600/80 text-white shadow-sm'
                      : 'text-studio-gray-text hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mb-5">
          {visibleProjects.map((project) => {
            const Icon = iconMap[project.iconName];
            const isFeaturedGame = project.id === 'tiktok-game';

            return (
              <article
                key={project.id}
                className={`group rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 border shadow-card-glow ${
                  isFeaturedGame
                    ? 'bg-gradient-to-br from-[#170F2B] via-[#0C0E20] to-[#0A1424] border-pink-500/35 sm:col-span-2 lg:col-span-2'
                    : 'bg-[#090C1B]/90 border-white/10 hover:border-purple-500/40'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isFeaturedGame
                            ? 'bg-pink-500/20 text-pink-300 border-pink-400/40'
                            : 'bg-purple-500/15 text-purple-300 border-purple-500/30'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] text-studio-gray-muted block">
                          {project.categoryLabel}
                        </span>
                        <h3 className="font-display font-bold text-base text-white leading-snug">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap flex-shrink-0 ${statusClasses[project.statusTone]}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-studio-gray-text leading-relaxed mb-3.5">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.07] text-[11px] text-studio-gray-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs">
                    <a
                      href={BRAND.getTelegramLink(project.telegramMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>
                        {isFeaturedGame ? 'Обговорити гру' : 'Хочу схожий'}
                      </span>
                    </a>

                    {(project.url || project.repoUrl) && (
                      <a
                        href={project.url ?? project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-studio-gray-text hover:text-white transition-colors"
                      >
                        <span>{project.url ? 'Відкрити сайт' : 'GitHub'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* All Official Links Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <a
            href={BRAND.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-[#090C1B]/90 border border-white/10 hover:border-pink-400/45 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-pink-500/15 border border-pink-500/30 text-pink-300 flex items-center justify-center">
                <UserPlus className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">
                  TikTok {BRAND.tiktok.username}
                </span>
                <span className="text-[11px] text-studio-gray-muted">
                  Підписатися на канал і стріми
                </span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-studio-gray-muted group-hover:text-pink-300 transition-colors" />
          </a>

          <a
            href={BRAND.telegram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-[#090C1B]/90 border border-white/10 hover:border-cyan-400/45 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 flex items-center justify-center">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">
                  Telegram {BRAND.telegram.username}
                </span>
                <span className="text-[11px] text-studio-gray-muted">
                  Замовлення, ідеї та зв’язок
                </span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-studio-gray-muted group-hover:text-cyan-300 transition-colors" />
          </a>

          <a
            href={BRAND.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 rounded-2xl bg-[#090C1B]/90 border border-white/10 hover:border-purple-400/45 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-300 flex items-center justify-center">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">
                  GitHub / {BRAND.github.username}
                </span>
                <span className="text-[11px] text-studio-gray-muted">
                  Репозиторії сайтів і розробок
                </span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-studio-gray-muted group-hover:text-purple-300 transition-colors" />
          </a>
        </div>
      </div>
    </section>
  );
};
