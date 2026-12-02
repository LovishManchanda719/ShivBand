"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Eye,
  Users,
  PhoneCall,
  MessageSquare,
  TrendingUp,
  Percent,
  Layers,
  AlertCircle,
} from "lucide-react";

export type LineChartRange = "7d" | "28d" | "3m" | "1y" | "all";

export interface DailyLinePoint {
  date: string;
  displayDate: string;
  shortDay: string;
  fullDisplayDate: string;
  isToday: boolean;
  pageViews: number;
  uniqueVisitors: number;
  callClicks: number;
  whatsappClicks: number;
  bookingClicks: number;
  inquiries: number;
}

export interface RangeRatioSummary {
  uniqueUsers: number;
  totalInquiries: number;
  uniqueInquiringUsers: number;
  totalViews: number;
  totalCalls: number;
  totalWhatsapp: number;
}

export interface RangeUserAverage {
  range: LineChartRange;
  label: string;
  avgUsersPerDay: number;
  days: number;
  totalDailyUsers: number;
  isPotentiallyTruncated?: boolean;
}

interface DailyAnalyticsLineChartProps {
  range: LineChartRange;
  onRangeChange: (range: LineChartRange) => void;
  data: DailyLinePoint[];
  summary: RangeRatioSummary;
  rangeUserAverages?: RangeUserAverage[];
  isDarkMode: boolean;
  selectedSpecificDate: string | null;
  onSelectDate: (date: string | null) => void;
  isTruncated?: boolean;
  onLoadAllEvents?: () => void;
  isLoading?: boolean;
}

type SeriesKey = "views" | "users" | "calls" | "whatsapp";

interface SeriesConfig {
  key: SeriesKey;
  label: string;
  color: string;
  axis: "left" | "right";
  getValue: (d: DailyLinePoint) => number;
  icon: React.ComponentType<{ className?: string }>;
}

const SERIES_CONFIG: SeriesConfig[] = [
  {
    key: "views",
    label: "Views",
    color: "#3B82F6",
    axis: "left",
    getValue: (d) => d.pageViews,
    icon: Eye,
  },
  {
    key: "users",
    label: "Users",
    color: "#E11D48",
    axis: "left",
    getValue: (d) => d.uniqueVisitors,
    icon: Users,
  },
  {
    key: "calls",
    label: "Calls",
    color: "#F59E0B",
    axis: "right",
    getValue: (d) => d.callClicks,
    icon: PhoneCall,
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    color: "#10B981",
    axis: "right",
    getValue: (d) => d.whatsappClicks,
    icon: MessageSquare,
  },
];

const RANGE_OPTIONS: Array<{ id: LineChartRange; label: string }> = [
  { id: "7d", label: "7 Days" },
  { id: "28d", label: "28 Days" },
  { id: "3m", label: "3 Months" },
  { id: "1y", label: "1 Year" },
  { id: "all", label: "All Time" },
];

function computeNiceMax(rawMax: number): number {
  if (rawMax <= 4) return 4;
  const rawStep = rawMax / 4;
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const normalized = rawStep / magnitude;
  let niceNormalized = 1;
  if (normalized <= 1) niceNormalized = 1;
  else if (normalized <= 2) niceNormalized = 2;
  else if (normalized <= 2.5) niceNormalized = 2.5;
  else if (normalized <= 5) niceNormalized = 5;
  else niceNormalized = 10;

  const step = Math.max(1, Math.ceil(niceNormalized * magnitude));
  return step * 4;
}

export function formatAvgUsersPerDay(avg: number): string {
  if (!Number.isFinite(avg) || avg <= 0) return "0.0";
  if (avg < 0.1) return avg.toFixed(2);
  return avg.toFixed(1);
}

export function formatInquiryToUserRatio(totalInquiries: number, uniqueUsers: number): string {
  if (uniqueUsers > 0) {
    if (totalInquiries === 0) return "0 : 1";
    const ratio = totalInquiries / uniqueUsers;
    if (ratio < 0.01) return `${ratio.toFixed(3)} : 1`;
    if (ratio < 1) return `${ratio.toFixed(2)} : 1`;
    return `${ratio.toFixed(1)} : 1`;
  }
  if (totalInquiries > 0) {
    return `${totalInquiries} : 0`;
  }
  return "0 : 0";
}

export default function DailyAnalyticsLineChart({
  range,
  onRangeChange,
  data,
  summary,
  rangeUserAverages,
  isDarkMode,
  selectedSpecificDate,
  onSelectDate,
  isTruncated = false,
  onLoadAllEvents,
  isLoading = false,
}: DailyAnalyticsLineChartProps) {
  const [visibleSeries, setVisibleSeries] = useState<Record<SeriesKey, boolean>>({
    views: true,
    users: true,
    calls: true,
    whatsapp: true,
  });
  const [dualAxis, setDualAxis] = useState<boolean>(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const toggleSeries = (key: SeriesKey) => {
    setVisibleSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      // Prevent hiding all 4 lines simultaneously
      if (!Object.values(next).some(Boolean)) return prev;
      return next;
    });
  };

  const SVG_W = 960;
  const SVG_H = 310;
  const PAD_LEFT = 46;
  const PAD_RIGHT = dualAxis ? 46 : 20;
  const PAD_TOP = 18;
  const PAD_BOTTOM = 38;
  const PLOT_W = SVG_W - PAD_LEFT - PAD_RIGHT;
  const PLOT_H = SVG_H - PAD_TOP - PAD_BOTTOM;

  const { leftMax, rightMax } = useMemo(() => {
    let maxLeft = 0;
    let maxRight = 0;
    let maxAll = 0;

    data.forEach((d) => {
      SERIES_CONFIG.forEach((s) => {
        if (!visibleSeries[s.key]) return;
        const val = s.getValue(d);
        if (val > maxAll) maxAll = val;
        if (s.axis === "left" && val > maxLeft) maxLeft = val;
        if (s.axis === "right" && val > maxRight) maxRight = val;
      });
    });

    if (!dualAxis) {
      const shared = computeNiceMax(maxAll);
      return { leftMax: shared, rightMax: shared };
    }

    return {
      leftMax: computeNiceMax(maxLeft),
      rightMax: computeNiceMax(maxRight),
    };
  }, [data, visibleSeries, dualAxis]);

  const getX = (index: number): number => {
    if (data.length <= 1) return PAD_LEFT + PLOT_W / 2;
    return PAD_LEFT + (index / (data.length - 1)) * PLOT_W;
  };

  const getY = (val: number, axis: "left" | "right"): number => {
    const maxVal = axis === "left" ? leftMax : rightMax;
    const clamped = Math.max(0, Math.min(val, maxVal));
    return PAD_TOP + PLOT_H - (clamped / maxVal) * PLOT_H;
  };

  const xTickIndices = useMemo(() => {
    const n = data.length;
    if (n === 0) return [];
    if (n <= 10) return data.map((_, i) => i);

    const maxTicks = n <= 31 ? 8 : n <= 100 ? 7 : 8;
    const step = Math.ceil((n - 1) / (maxTicks - 1));
    const indices: number[] = [];
    for (let i = 0; i < n; i += step) {
      indices.push(i);
    }
    if (indices[indices.length - 1] !== n - 1) {
      // Avoid overlapping the last label if too close to previous
      if (n - 1 - indices[indices.length - 1] < Math.max(2, Math.floor(step * 0.45))) {
        indices[indices.length - 1] = n - 1;
      } else {
        indices.push(n - 1);
      }
    }
    return indices;
  }, [data]);

  const handlePointerMove = (clientX: number) => {
    if (!svgRef.current || data.length === 0) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const svgX = ((clientX - rect.left) / rect.width) * SVG_W;
    if (data.length === 1) {
      setHoveredIndex(0);
      return;
    }
    const rawIdx = ((svgX - PAD_LEFT) / PLOT_W) * (data.length - 1);
    const idx = Math.max(0, Math.min(data.length - 1, Math.round(rawIdx)));
    setHoveredIndex(idx);
  };

  const hoveredPoint = hoveredIndex !== null ? data[hoveredIndex] : null;
  const showMarkersOnAllPoints = data.length <= 35;

  const ratioDisplay = formatInquiryToUserRatio(summary.totalInquiries, summary.uniqueUsers);
  const convRatePct =
    summary.uniqueUsers > 0
      ? ((summary.totalInquiries / summary.uniqueUsers) * 100).toFixed(1)
      : "0.0";
  const activeRangeAvgUsers =
    data.length > 0
      ? data.reduce((sum, d) => sum + d.uniqueVisitors, 0) / data.length
      : 0;

  return (
    <div
      className={`p-5 sm:p-6 rounded-2xl border ${
        isDarkMode ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"
      }`}
    >
      {/* Header & Range Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-black flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-gold" />
              <span>Daily Performance Line Graph</span>
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-maroon/15 text-gold border border-maroon/30">
              {data.length} {data.length === 1 ? "Day" : "Days"}
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Daily Views, Unique Users, Calls, and WhatsApp inquiries for every calendar day. Hover to inspect or click a day to filter logs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Range Pills: 7 days, 28 days, 3 months, 1 year, all time */}
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            {RANGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                onClick={() => onRangeChange(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  range === opt.id
                    ? "bg-maroon text-white shadow-sm"
                    : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Dual vs Shared Y-Axis Toggle */}
          <button
            onClick={() => setDualAxis((v) => !v)}
            title={
              dualAxis
                ? "Dual Axis: Left = Views & Users, Right = Calls & WhatsApp"
                : "Shared Axis: All 4 metrics share one Y-axis"
            }
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all ${
              dualAxis
                ? "bg-gold/15 text-gold border-gold/30"
                : isDarkMode
                ? "bg-gray-800 text-gray-300 border-gray-700"
                : "bg-gray-100 text-gray-700 border-gray-300"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{dualAxis ? "Dual Axis" : "Single Axis"}</span>
          </button>
        </div>
      </div>

      {/* Warning if fetch limit may truncate long ranges */}
      {isTruncated && (
        <div
          className={`mb-4 px-3.5 py-2.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs ${
            isDarkMode
              ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
              : "bg-amber-50 border-amber-200 text-amber-800"
          }`}
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              Event fetch limit reached — older historical days may be incomplete until all events are loaded.
            </span>
          </div>
          {onLoadAllEvents && (
            <button
              onClick={onLoadAllEvents}
              disabled={isLoading}
              className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs transition-colors disabled:opacity-50"
            >
              {isLoading ? "Loading..." : "Load All Events"}
            </button>
          )}
        </div>
      )}

      {/* Range Summary Strip (Views, Users, Avg Users / Day, Calls, WhatsApp, Inquiry : User Ratio) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
        <div
          className={`p-3 rounded-xl border ${
            isDarkMode ? "bg-gray-800/50 border-gray-800" : "bg-gray-50 border-gray-200"
          }`}
        >
          <div className="text-[10px] font-bold uppercase tracking-wider text-blue-500 flex items-center gap-1">
            <Eye className="w-3 h-3" /> Views
          </div>
          <div className="text-xl font-black mt-0.5">{summary.totalViews}</div>
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDarkMode ? "bg-gray-800/50 border-gray-800" : "bg-gray-50 border-gray-200"
          }`}
        >
          <div className="text-[10px] font-bold uppercase tracking-wider text-rose-500 flex items-center gap-1">
            <Users className="w-3 h-3" /> Unique Users
          </div>
          <div className="text-xl font-black mt-0.5">{summary.uniqueUsers}</div>
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDarkMode ? "bg-gray-800/50 border-gray-800" : "bg-gray-50 border-gray-200"
          }`}
        >
          <div className="text-[10px] font-bold uppercase tracking-wider text-gold flex items-center gap-1">
            <Users className="w-3 h-3" /> Avg Users / Day
          </div>
          <div className="text-xl font-black mt-0.5 flex items-baseline gap-1.5">
            <span>{formatAvgUsersPerDay(activeRangeAvgUsers)}</span>
            <span className="text-[10px] font-semibold text-gray-400">
              / {data.length}d
            </span>
          </div>
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDarkMode ? "bg-gray-800/50 border-gray-800" : "bg-gray-50 border-gray-200"
          }`}
        >
          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1">
            <PhoneCall className="w-3 h-3" /> Calls
          </div>
          <div className="text-xl font-black mt-0.5 text-amber-500">{summary.totalCalls}</div>
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDarkMode ? "bg-gray-800/50 border-gray-800" : "bg-gray-50 border-gray-200"
          }`}
        >
          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-1">
            <MessageSquare className="w-3 h-3" /> WhatsApp
          </div>
          <div className="text-xl font-black mt-0.5 text-emerald-500">{summary.totalWhatsapp}</div>
        </div>

        <div
          className={`p-3 rounded-xl border ${
            isDarkMode
              ? "bg-maroon/15 border-maroon/40"
              : "bg-maroon/5 border-maroon/20"
          }`}
        >
          <div className="text-[10px] font-bold uppercase tracking-wider text-gold flex items-center gap-1">
            <Percent className="w-3 h-3" /> Inquiry : User Ratio
          </div>
          <div className="text-xl font-black mt-0.5 flex items-baseline gap-2">
            <span>{ratioDisplay}</span>
            <span className="text-[11px] font-bold text-emerald-500">({convRatePct}%)</span>
          </div>
        </div>
      </div>

      {/* Average Users Per Day Across All 5 Timeframes */}
      {rangeUserAverages && rangeUserAverages.length > 0 && (
        <div
          className={`mb-5 p-3.5 rounded-xl border ${
            isDarkMode ? "bg-gray-800/30 border-gray-800" : "bg-gray-50/70 border-gray-200"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-rose-500" />
              <span>Average Users Per Day</span>
            </div>
            <span className="text-[11px] text-gray-400">
              Daily unique visitors averaged over each period • Click to view graph
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {rangeUserAverages.map((item) => {
              const isActive = range === item.range;
              return (
                <button
                  key={item.range}
                  type="button"
                  onClick={() => onRangeChange(item.range)}
                  className={`text-left p-3 rounded-xl border transition-all ${
                    isActive
                      ? isDarkMode
                        ? "bg-maroon/20 border-maroon/60 ring-1 ring-maroon/40"
                        : "bg-maroon/5 border-maroon/40 ring-1 ring-maroon/20"
                      : isDarkMode
                      ? "bg-gray-900/60 border-gray-800 hover:border-gray-700"
                      : "bg-white border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isActive ? "text-gold" : "text-gray-400"
                      }`}
                    >
                      {item.label}
                    </span>
                    {item.isPotentiallyTruncated && (
                      <span
                        title="Fetch limit reached — click to load all events for full accuracy"
                        className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30"
                      >
                        Partial
                      </span>
                    )}
                  </div>
                  <div className="text-lg font-black mt-1 flex items-baseline gap-1.5">
                    <span>{formatAvgUsersPerDay(item.avgUsersPerDay)}</span>
                    <span className="text-[11px] font-semibold text-gray-400">/ day</span>
                  </div>
                  <div className="text-[11px] text-gray-400 mt-0.5">
                    {item.totalDailyUsers} total across {item.days}{" "}
                    {item.days === 1 ? "day" : "days"}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Series Toggle Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex flex-wrap items-center gap-2">
          {SERIES_CONFIG.map((s) => {
            const active = visibleSeries[s.key];
            const Icon = s.icon;
            return (
              <button
                key={s.key}
                onClick={() => toggleSeries(s.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-all ${
                  active
                    ? isDarkMode
                      ? "bg-gray-800 border-gray-600 text-white"
                      : "bg-white border-gray-300 text-gray-900 shadow-sm"
                    : "opacity-45 border-transparent bg-gray-100 dark:bg-gray-800/40 text-gray-500"
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <Icon className="w-3 h-3" />
                <span>{s.label}</span>
                {dualAxis && (
                  <span className="text-[9px] uppercase opacity-60 font-semibold">
                    ({s.axis === "left" ? "L" : "R"})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {dualAxis && (
          <div className="text-[11px] text-gray-400">
            Left Axis: <strong className="text-blue-400">Views</strong> /{" "}
            <strong className="text-rose-400">Users</strong> &nbsp;•&nbsp; Right Axis:{" "}
            <strong className="text-amber-400">Calls</strong> /{" "}
            <strong className="text-emerald-400">WhatsApp</strong>
          </div>
        )}
      </div>

      {/* Line Graph SVG */}
      {data.length === 0 ? (
        <div className="py-16 text-center text-xs text-gray-400">
          No daily traffic logs recorded yet.
        </div>
      ) : (
        <div className="relative w-full select-none">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="w-full h-auto overflow-visible cursor-crosshair touch-pan-y"
            onMouseMove={(e) => handlePointerMove(e.clientX)}
            onMouseLeave={() => setHoveredIndex(null)}
            onTouchMove={(e) => {
              if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
            }}
            onClick={() => {
              if (hoveredPoint) {
                onSelectDate(
                  selectedSpecificDate === hoveredPoint.date ? null : hoveredPoint.date
                );
              }
            }}
          >
            {/* Horizontal Grid Lines + Y-Axis Tick Labels */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const y = PAD_TOP + PLOT_H - frac * PLOT_H;
              const leftTickVal = Math.round(frac * leftMax);
              const rightTickVal = Math.round(frac * rightMax);
              return (
                <g key={frac}>
                  <line
                    x1={PAD_LEFT}
                    x2={SVG_W - PAD_RIGHT}
                    y1={y}
                    y2={y}
                    stroke={isDarkMode ? "#1F2937" : "#E5E7EB"}
                    strokeWidth={frac === 0 ? 1.5 : 1}
                    strokeDasharray={frac === 0 ? undefined : "4 4"}
                  />
                  {/* Left Y-axis label */}
                  <text
                    x={PAD_LEFT - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="text-[11px] font-semibold"
                    fill={isDarkMode ? "#9CA3AF" : "#6B7280"}
                  >
                    {leftTickVal}
                  </text>
                  {/* Right Y-axis label (only in dualAxis mode) */}
                  {dualAxis && (
                    <text
                      x={SVG_W - PAD_RIGHT + 8}
                      y={y + 4}
                      textAnchor="start"
                      className="text-[11px] font-semibold"
                      fill={isDarkMode ? "#9CA3AF" : "#6B7280"}
                    >
                      {rightTickVal}
                    </text>
                  )}
                </g>
              );
            })}

            {/* X-Axis Date Labels */}
            {xTickIndices.map((idx) => {
              const d = data[idx];
              if (!d) return null;
              const x = getX(idx);
              return (
                <g key={d.date}>
                  <line
                    x1={x}
                    x2={x}
                    y1={PAD_TOP + PLOT_H}
                    y2={PAD_TOP + PLOT_H + 5}
                    stroke={isDarkMode ? "#374151" : "#D1D5DB"}
                    strokeWidth={1}
                  />
                  <text
                    x={x}
                    y={PAD_TOP + PLOT_H + 20}
                    textAnchor={
                      idx === 0 && data.length > 1
                        ? "start"
                        : idx === data.length - 1 && data.length > 1
                        ? "end"
                        : "middle"
                    }
                    className="text-[11px] font-semibold"
                    fill={
                      d.isToday
                        ? "#10B981"
                        : isDarkMode
                        ? "#9CA3AF"
                        : "#4B5563"
                    }
                  >
                    {d.isToday ? "Today" : d.displayDate}
                  </text>
                </g>
              );
            })}

            {/* Selected specific date highlight line */}
            {selectedSpecificDate &&
              (() => {
                const idx = data.findIndex((d) => d.date === selectedSpecificDate);
                if (idx === -1) return null;
                const x = getX(idx);
                return (
                  <line
                    x1={x}
                    x2={x}
                    y1={PAD_TOP}
                    y2={PAD_TOP + PLOT_H}
                    stroke="#D9B66F"
                    strokeWidth={2}
                    strokeDasharray="3 3"
                  />
                );
              })()}

            {/* Series Lines */}
            {SERIES_CONFIG.map((s) => {
              if (!visibleSeries[s.key]) return null;
              const points = data.map((d, i) => `${getX(i)},${getY(s.getValue(d), s.axis)}`);
              return (
                <g key={s.key}>
                  {data.length > 1 && (
                    <polyline
                      fill="none"
                      stroke={s.color}
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={points.join(" ")}
                    />
                  )}
                  {(showMarkersOnAllPoints || data.length === 1) &&
                    data.map((d, i) => (
                      <circle
                        key={`${s.key}-${d.date}`}
                        cx={getX(i)}
                        cy={getY(s.getValue(d), s.axis)}
                        r={hoveredIndex === i ? 5 : 2.75}
                        fill={s.color}
                        stroke={isDarkMode ? "#111827" : "#FFFFFF"}
                        strokeWidth={1.5}
                      />
                    ))}
                </g>
              );
            })}

            {/* Hover Crosshair & Active Dots */}
            {hoveredIndex !== null && hoveredPoint && (
              <g pointerEvents="none">
                <line
                  x1={getX(hoveredIndex)}
                  x2={getX(hoveredIndex)}
                  y1={PAD_TOP}
                  y2={PAD_TOP + PLOT_H}
                  stroke={isDarkMode ? "#6B7280" : "#9CA3AF"}
                  strokeWidth={1.25}
                  strokeDasharray="4 4"
                />
                {SERIES_CONFIG.map((s) => {
                  if (!visibleSeries[s.key]) return null;
                  const val = s.getValue(hoveredPoint);
                  return (
                    <circle
                      key={`hover-${s.key}`}
                      cx={getX(hoveredIndex)}
                      cy={getY(val, s.axis)}
                      r={5.5}
                      fill={s.color}
                      stroke={isDarkMode ? "#111827" : "#FFFFFF"}
                      strokeWidth={2}
                    />
                  );
                })}
              </g>
            )}
          </svg>

          {/* Floating Tooltip */}
          {hoveredIndex !== null && hoveredPoint && (
            <div
              className={`pointer-events-none absolute top-2 z-20 min-w-[190px] rounded-xl border p-3 shadow-xl text-xs backdrop-blur-md ${
                isDarkMode
                  ? "bg-gray-950/95 border-gray-700 text-white"
                  : "bg-white/95 border-gray-200 text-gray-900"
              }`}
              style={{
                left:
                  hoveredIndex > data.length * 0.62
                    ? undefined
                    : `calc(${((getX(hoveredIndex) / SVG_W) * 100).toFixed(1)}% + 12px)`,
                right:
                  hoveredIndex > data.length * 0.62
                    ? `calc(${(((SVG_W - getX(hoveredIndex)) / SVG_W) * 100).toFixed(1)}% + 12px)`
                    : undefined,
              }}
            >
              <div className="font-black text-[11px] mb-2 pb-1.5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between gap-2">
                <span>{hoveredPoint.fullDisplayDate}</span>
                {hoveredPoint.isToday && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-500 text-white uppercase">
                    Today
                  </span>
                )}
              </div>
              <div className="space-y-1">
                {SERIES_CONFIG.map((s) => (
                  <div key={s.key} className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                      <span>{s.label}</span>
                    </span>
                    <span className="font-bold tabular-nums">{s.getValue(hoveredPoint)}</span>
                  </div>
                ))}
                <div className="pt-1.5 mt-1.5 border-t border-gray-200 dark:border-gray-800 flex items-center justify-between gap-4 text-[11px]">
                  <span className="text-gold font-semibold">Inquiry : User</span>
                  <span className="font-black">
                    {formatInquiryToUserRatio(
                      hoveredPoint.inquiries,
                      hoveredPoint.uniqueVisitors
                    )}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
