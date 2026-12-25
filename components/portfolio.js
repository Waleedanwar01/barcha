"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Icon from "./icons";

const all = "All projects";

export default function Portfolio({ projects, filterable = false }) {
  const dialog = useRef(null);
  const [filter, setFilter] = useState(all);
  const [index, setIndex] = useState(0);
  const filters = [all, ...new Set(projects.map((project) => project.group))];
  const visible = filter === all ? projects : projects.filter((p) => p.group === filter);
  const current = visible[index];
  const single = projects.length === 1;
  const Heading = filterable ? "h2" : "h3";

  function move(direction) {
    setIndex((i) => (i + direction + visible.length) % visible.length);
  }

  return (
    <div>
      {filterable && (
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((group) => (
            <button
              type="button"
              className="chip"
              key={group}
              onClick={() => { setIndex(0); setFilter(group); }}
              aria-pressed={filter === group}
            >
              {group}
            </button>
          ))}
          <span role="status" className="muted font-mono text-xs">
            {visible.length} {visible.length === 1 ? "project" : "projects"}
          </span>
        </div>
      )}

      <div className={single ? "" : "grid gap-x-10 gap-y-14 md:grid-cols-2"}>
        {visible.map((project, i) => (
          <article key={project.image} className="project">
            <button
              type="button"
              className="project-print"
              aria-haspopup="dialog"
              aria-label={`Preview ${project.title}`}
              onClick={() => { setIndex(i); dialog.current.showModal(); }}
            >
              <Image
                src={project.image}
                priority={filterable && i < 2}
                alt=""
                width={1440}
                height={900}
                sizes="(min-width: 1480px) 624px, (min-width: 768px) 44vw, 90vw"
              />
              <span className="project-enlarge"><Icon name="expand" /></span>
            </button>
            <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              {project.category} · {project.region}
            </p>
            <Heading className="my-2 text-2xl font-bold leading-tight md:text-3xl">{project.title}</Heading>
            <p className="muted max-w-lg leading-relaxed">{project.text}</p>
          </article>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="preview-title"
        className="project-dialog"
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        <div>
          <div className="flex items-center justify-between gap-4 p-4">
            <span className="font-mono text-xs uppercase tracking-wider">
              {current.category} · {current.region}
            </span>
            <button type="button" className="round-link" aria-label="Close preview" onClick={() => dialog.current.close()}>
              <Icon name="plus" className="h-6 w-6 rotate-45" />
            </button>
          </div>
          <Image
            src={current.image}
            alt={`${current.title} homepage`}
            width={1440}
            height={900}
            className="max-h-[55dvh] w-full bg-ink/5 object-contain"
            unoptimized
          />
          <div className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div aria-live="polite">
              <h2 id="preview-title" className="text-xl font-bold md:text-2xl">{current.title}</h2>
              <p className="muted mt-1 text-sm">{current.tags.join(" · ")}</p>
            </div>
            {visible.length > 1 && (
              <div className="flex items-center gap-3">
                <button type="button" className="round-link" aria-label="Previous project" onClick={() => move(-1)}>
                  <Icon name="arrow" className="h-5 w-5 rotate-180" />
                </button>
                <span className="font-mono text-xs">{index + 1} / {visible.length}</span>
                <button type="button" className="round-link" aria-label="Next project" onClick={() => move(1)}>
                  <Icon name="arrow" />
                </button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
