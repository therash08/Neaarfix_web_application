import * as React from "react";
import {
  DEMO_CATEGORY_DEMAND,
  DEMO_WEEKLY_BOOKING_SERIES,
} from "@/data/mock-admin";

/**
 * Accessible, token-driven 7-day booking volume chart (zero decorative gradients).
 * Includes a screen-reader data table fallback for full WCAG compliance.
 */
export function WeeklyBookingsChart() {
  const maxVal = Math.max(
    ...DEMO_WEEKLY_BOOKING_SERIES.map((d) => d.completed + d.scheduled),
    1,
  );
  const chartHeight = 156;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-fg-muted">
          7-day Sylhet dispatch volume (demo series)
        </span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-fg-secondary">
            <span
              className="h-2.5 w-2.5 rounded-[2px] bg-brand"
              aria-hidden="true"
            />
            Completed
          </span>
          <span className="inline-flex items-center gap-1.5 text-fg-secondary">
            <span
              className="h-2.5 w-2.5 rounded-[2px] bg-brand-border"
              aria-hidden="true"
            />
            Scheduled
          </span>
        </div>
      </div>

      <svg
        role="img"
        aria-label="Weekly Sylhet bookings bar chart showing completed and scheduled visits from Tuesday to Monday"
        viewBox="0 0 420 190"
        className="h-48 w-full overflow-visible"
      >
        {[0, 0.5, 1].map((ratio) => {
          const y = 12 + chartHeight * (1 - ratio);
          const tickVal = Math.round(maxVal * ratio);
          return (
            <g key={ratio}>
              <line
                x1="28"
                x2="412"
                y1={y}
                y2={y}
                stroke="var(--border-subtle)"
                strokeWidth="1"
              />
              <text
                x="22"
                y={y + 4}
                textAnchor="end"
                fill="var(--fg-muted)"
                fontSize="10"
                fontFamily="var(--font-mono)"
              >
                {tickVal}
              </text>
            </g>
          );
        })}

        {DEMO_WEEKLY_BOOKING_SERIES.map((point, idx) => {
          const colX = 44 + idx * 53;
          const barW = 24;
          const completedH = Math.round((point.completed / maxVal) * chartHeight);
          const scheduledH = Math.round((point.scheduled / maxVal) * chartHeight);
          const completedY = 12 + chartHeight - completedH;
          const scheduledY = completedY - scheduledH;

          return (
            <g key={point.day}>
              <rect
                x={colX}
                y={scheduledY}
                width={barW}
                height={Math.max(0, scheduledH)}
                rx="2"
                fill="var(--brand-border)"
              >
                <title>
                  {point.day}: {point.scheduled} scheduled
                </title>
              </rect>
              <rect
                x={colX}
                y={completedY}
                width={barW}
                height={Math.max(0, completedH)}
                rx="2"
                fill="var(--brand-primary)"
              >
                <title>
                  {point.day}: {point.completed} completed
                </title>
              </rect>
              <text
                x={colX + barW / 2}
                y="184"
                textAnchor="middle"
                fill="var(--fg-muted)"
                fontSize="11"
                fontFamily="var(--font-sans)"
              >
                {point.day}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Screen-reader data table */}
      <table className="sr-only">
        <caption>Weekly demonstration bookings</caption>
        <thead>
          <tr>
            <th>Day</th>
            <th>Completed</th>
            <th>Scheduled</th>
          </tr>
        </thead>
        <tbody>
          {DEMO_WEEKLY_BOOKING_SERIES.map((d) => (
            <tr key={d.day}>
              <td>{d.day}</td>
              <td>{d.completed}</td>
              <td>{d.scheduled}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Clean proportional trade demand breakdown using semantic tokens.
 */
export function CategoryDemandChart() {
  return (
    <div className="space-y-3.5">
      {DEMO_CATEGORY_DEMAND.map((row) => (
        <div key={row.label} className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-medium text-fg-primary">{row.label}</span>
            <span className="font-mono text-fg-muted tabular-nums">
              {row.count} visits · {row.sharePct}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-[2px] bg-subtle">
            <div
              className="h-full bg-brand"
              style={{ width: `${row.sharePct * 3}%`, maxWidth: "100%" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
