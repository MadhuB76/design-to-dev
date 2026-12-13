import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Shuffle } from "lucide-react";
import ArchiveDialog from "./ArchiveDialog";

/**
 * Interactive "Shuffle" modal that surfaces a random artifact from across
 * Madhu's entire curious-mind archive (sketch, thought, track, quote, observation, or case study).
 */
export default function ShuffleModal({ item, open, onClose, onShuffleAgain }) {
  return (
    <ArchiveDialog
      open={open && Boolean(item)}
      onClose={onClose}
      titleId="shuffle-modal-title"
    >
      {item && (
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 pr-10">
            <span className="rounded-full bg-vermilion px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              Shuffled Artifact
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              From: {item.collection}
            </span>
          </div>

          <h1
            id="shuffle-modal-title"
            className="mt-3 font-serif text-3xl sm:text-4xl text-ink leading-tight"
          >
            {item.title}
          </h1>

          {item.image && (
            <div
              className="mt-4 flex items-center justify-center overflow-hidden rounded-xl border border-ink/12 max-h-[42dvh]"
              style={{ backgroundColor: item.bg || "#EDE5D8" }}
            >
              <img
                src={item.image}
                alt={item.title}
                className={`${
                  item.isSvg
                    ? "max-h-[38dvh] w-auto p-6 object-contain"
                    : "max-h-[42dvh] w-full object-contain"
                }`}
              />
            </div>
          )}

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">
            {item.body}
          </p>

          {item.handNote && (
            <p className="mt-3 font-hand text-xl text-vermilion">
              “{item.handNote}”
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-5">
            <button
              type="button"
              onClick={onShuffleAgain}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-paper hover:bg-vermilion transition-colors"
            >
              <Shuffle className="size-3.5" />
              <span>Shuffle another</span>
            </button>

            {item.to && (
              <Link
                to={item.to}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-4 py-2.5 text-xs font-semibold text-ink hover:border-vermilion hover:text-vermilion transition-colors"
              >
                <span>{item.ctaLabel || "Explore collection"}</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}
    </ArchiveDialog>
  );
}
