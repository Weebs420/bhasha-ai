import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Layers } from 'lucide-react';
import {
  ARCHITECTURE_LAYERS,
  ArchitectureStatus,
  INTEGRATED_CAPABILITIES,
} from '../data/integratedArchitecture';

function statusClass(status: ArchitectureStatus): string {
  if (status === 'Live Local') return 'text-emerald-700 dark:text-emerald-400';
  if (status === 'API Ready') return 'text-bhasha-primary dark:text-bhasha-light';
  return 'text-amber-700 dark:text-amber-400';
}

export function IntegratedArchitectureCard() {
  const [openLayerId, setOpenLayerId] = useState<string>('pillars_media');

  return (
    <section className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-5 space-y-5">
      {/* Header & Core Principle */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bhasha-primary dark:text-bhasha-light">
          <Layers className="w-4 h-4" />
          <span>Integrated Product & Technology Architecture (A to Z)</span>
        </div>
        <h2 className="font-display font-bold text-xl text-ink-light dark:text-ink-dark">
          Bhasha AI Ecosystem — Selective Discovery & Scalable Engineering
        </h2>
        <p className="text-xs text-muted-light dark:text-muted-dark max-w-3xl">
          Not a social media clone: Bhasha AI selectively adapts personalized ranking, short-form lesson pacing, and scalable media pipelines to accelerate independent communication.
        </p>
        <blockquote className="rounded-xl border-l-4 border-bhasha-primary bg-bhasha-soft/50 dark:bg-canvas-dark/60 px-4 py-3 text-xs sm:text-sm font-medium text-ink-light dark:text-ink-dark">
          “The goal is not to make learners dependent on AI. The goal is to make them independently capable of communicating.”
        </blockquote>
      </div>

      {/* 5 Core Capabilities */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
          Five Integrated Capabilities
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {INTEGRATED_CAPABILITIES.map((cap) => (
            <div
              key={cap.id}
              className="p-3 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/60 dark:bg-canvas-dark/50 space-y-1"
            >
              <p className="font-display font-bold text-xs text-bhasha-primary dark:text-bhasha-light">
                {cap.title}
              </p>
              <p className="text-[11px] text-muted-light dark:text-muted-dark leading-relaxed">
                {cap.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Layered Stack Accordion */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-light dark:text-muted-dark">
          <span className="font-semibold uppercase tracking-wider">Layered Ecosystem Stack</span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold">● Live Local</span>
            <span className="text-bhasha-primary dark:text-bhasha-light font-semibold">● API Ready</span>
            <span className="text-amber-700 dark:text-amber-400 font-semibold">● Planned External</span>
          </div>
        </div>

        <div className="space-y-2">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const isOpen = openLayerId === layer.id;
            return (
              <div
                key={layer.id}
                className="rounded-xl border border-border-light dark:border-border-dark overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenLayerId(isOpen ? '' : layer.id)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left bg-canvas-light/50 dark:bg-canvas-dark/50 hover:bg-bhasha-soft/40 dark:hover:bg-bhasha-primary/10 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="font-display font-bold text-sm text-ink-light dark:text-ink-dark">
                      {layer.title}
                    </p>
                    <p className="text-xs text-muted-light dark:text-muted-dark">{layer.subtitle}</p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-muted-light shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-muted-light shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-4 space-y-3 bg-surface-light dark:bg-surface-dark border-t border-border-light dark:border-border-dark">
                    <p className="text-xs text-muted-light dark:text-muted-dark">
                      <strong className="text-ink-light dark:text-ink-dark">Educational adaptation:</strong>{' '}
                      {layer.tiktokPatternAdapted}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {layer.nodes.map((node) => (
                        <div
                          key={node.name}
                          className="p-3 rounded-xl border border-border-light dark:border-border-dark bg-canvas-light/40 dark:bg-canvas-dark/40 space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-ink-light dark:text-ink-dark">{node.name}</span>
                            <span className={`text-[10px] font-semibold whitespace-nowrap ${statusClass(node.status)}`}>
                              {node.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-light dark:text-muted-dark leading-relaxed">
                            {node.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
