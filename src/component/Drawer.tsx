"use client";

import React from "react";
import { Minus, Plus } from "lucide-react";

/**
 * Simple drawer implemented with Tailwind CSS and React state.
 * - Opens from left
 * - Accessible: focus trap is not implemented here (basic)
 */

export function DrawerDemo() {
  const [open, setOpen] = React.useState(false);
  const [goal, setGoal] = React.useState(350);

  function onClick(adjustment: number) {
    setGoal((g) => Math.max(200, Math.min(400, g + adjustment)));
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 border rounded-md hover:bg-gray-50"
      >
        Open Drawer
      </button>

      {/* backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={() => setOpen(false)}
          aria-hidden
        />
      )}

      {/* drawer panel */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-full max-w-sm transform bg-white shadow-lg transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!open}
      >
        <div className="mx-auto w-full max-w-sm h-full flex flex-col">
          <header className="p-4 border-b">
            <h3 className="text-lg font-medium">Move Goal</h3>
            <p className="text-sm text-gray-500">Set your daily activity goal.</p>
          </header>

          <div className="p-4 flex-1">
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => onClick(-10)}
                disabled={goal <= 200}
                className="h-8 w-8 flex items-center justify-center rounded-full border disabled:opacity-50"
                aria-label="Decrease"
              >
                <Minus size={16} />
              </button>

              <div className="text-center">
                <div className="text-6xl font-bold tracking-tight">{goal}</div>
                <div className="text-xs uppercase text-gray-500">Calories/day</div>
              </div>

              <button
                onClick={() => onClick(10)}
                disabled={goal >= 400}
                className="h-8 w-8 flex items-center justify-center rounded-full border disabled:opacity-50"
                aria-label="Increase"
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="mt-4 h-[120px] rounded-md border border-dashed flex items-center justify-center text-sm text-gray-400">
              {/* Placeholder for chart */}
              Chart placeholder
            </div>
          </div>

          <footer className="p-4 border-t flex items-center justify-end gap-2">
            <button
              onClick={() => {
                /* submit action */
                setOpen(false);
              }}
              className="px-3 py-2 rounded-md bg-blue-600 text-white"
            >
              Submit
            </button>
            <button
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-md border"
            >
              Cancel
            </button>
          </footer>
        </div>
      </aside>
    </>
  );
}
