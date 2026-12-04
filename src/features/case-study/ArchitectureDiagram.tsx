import type { ArchitectureLayer } from "@/types";

/**
 * Data-driven layered diagram. Layers stack top to bottom with a connector
 * between them; the same content is exposed to assistive technology as a list.
 */
export function ArchitectureDiagram({ layers, summary }: { layers: ArchitectureLayer[]; summary: string }) {
  return (
    <figure className="border-[5px] border-accent bg-bg-deep p-5 sm:p-8">
      <ol className="mx-auto max-w-3xl">
        {layers.map((layer, index) => (
          <li key={layer.label}>
            {index > 0 ? (
              <div aria-hidden="true" className="relative mx-auto h-8 w-[3px] bg-accent">
                <span className="absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 border-r-[3px] border-b-[3px] border-accent" />
              </div>
            ) : null}
            <div className="border-2 border-line-strong bg-surface p-4 sm:p-5">
              <p className="label-mono text-[0.625rem] text-accent-text">
                {String(index + 1).padStart(2, "0")} · {layer.label}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {layer.nodes.map((node) => (
                  <li
                    key={node}
                    className="border-2 border-accent/60 bg-bg-deep px-3.5 py-2 text-sm font-bold"
                  >
                    {node}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-muted">
        <span className="label-mono mr-2 text-[0.625rem]">Conceptual diagram</span>
        {summary}
      </figcaption>
    </figure>
  );
}
