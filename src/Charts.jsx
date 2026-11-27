import React, { useEffect, useRef, useState } from "react";
import { CaretDown, ArrowsClockwise } from "@phosphor-icons/react";
const colors = {
  ink: "#543932",
  rose: "#a35366",
  mint: "#bfc8ad",
  teal: "#47676a",
  lavender: "#b29ab7",
  peach: "#e99a7a",
  line: "#ddd4cc",
};
const profiles = {
  mild: [18, 20, 25, 28, 27, 24, 21, 18, 19, 22, 24, 22, 18],
  warm: [25, 29, 34, 38, 40, 37, 33, 30, 31, 35, 39, 37, 32],
};
export function DataChart({
  kind = "profile",
  mode = "mild",
  dark = false,
  height = 300,
  step = 3,
  compact = false,
}) {
  const ref = useRef(null),
    api = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.motion === "reduced",
  );
  useEffect(() => {
    const change = (e) => setReducedMotion(e.detail);
    window.addEventListener("thermastencil:motion", change);
    return () => window.removeEventListener("thermastencil:motion", change);
  }, []);
  const [active, setActive] = useState(false),
    [replay, setReplay] = useState(0),
    [table, setTable] = useState(false),
    [chartError, setChartError] = useState(false);
  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setActive(true);
          ob.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);
  useEffect(() => {
    if (!active || !ref.current) return;
    let cancelled = false,
      observer;
    setChartError(false);
    import("./chart-engine")
      .then((echarts) => {
        if (cancelled || !ref.current) return;
        const chart = echarts.init(ref.current, null, { renderer: "canvas" });
        api.current = chart;
        const ink = dark ? "#f6ebdd" : colors.ink;
        const line = dark ? "rgba(246,235,221,.16)" : colors.line;
        const reduced = reducedMotion;
        const base = {
          animation: !reduced,
          animationDuration: 1300,
          animationDurationUpdate: 700,
          animationEasing: "cubicOut",
          textStyle: {
            fontFamily: "DM Sans Variable, sans-serif",
            color: ink,
            fontSize: 12,
          },
          tooltip: {
            trigger: "axis",
            backgroundColor: dark ? "#244c50" : "#fffaf4",
            borderColor: line,
            textStyle: { color: ink },
            extraCssText:
              "border-radius:8px;padding:12px;box-shadow:0 8px 30px #0001",
          },
          grid: { left: compact ? 30 : 42, right: 20, top: 25, bottom: 35 },
        };
        let option;
        if (kind === "profile")
          option = {
            ...base,
            xAxis: {
              type: "category",
              boundaryGap: false,
              data: Array.from({ length: 13 }, (_, i) => i * 6),
              axisLine: { lineStyle: { color: line } },
              axisTick: { show: false },
              axisLabel: { color: ink, formatter: "{value} h" },
            },
            yAxis: {
              type: "value",
              min: 10,
              max: 45,
              splitLine: { lineStyle: { color: line, type: "dashed" } },
              axisLabel: { color: ink, formatter: "{value}°" },
            },
            series: [
              {
                name:
                  mode === "warm"
                    ? "AMB-W02 · proposed profile"
                    : "AMB-M01 · prior profile",
                type: "line",
                smooth: 0.35,
                showSymbol: false,
                lineStyle: {
                  color: mode === "warm" ? colors.peach : colors.rose,
                  width: 3,
                },
                itemStyle: {
                  color: mode === "warm" ? colors.peach : colors.rose,
                },
                areaStyle: {
                  color: mode === "warm" ? colors.peach : colors.lavender,
                  opacity: 0.16,
                },
                data: profiles[mode],
              },
            ],
            tooltip: {
              ...base.tooltip,
              valueFormatter: (v) => `${v} °C · illustrative ambient profile`,
            },
          };
        else if (kind === "matrix")
          option = {
            ...base,
            grid: { left: 95, right: 15, top: 20, bottom: 35 },
            tooltip: {
              formatter: (p) =>
                `${["Payload", "Insert", "Profile", "Duration"][p.value[0]]} · ${["Match", "Changed", "No evidence"][p.value[2]]}`,
              ...base.tooltip,
            },
            xAxis: {
              type: "category",
              data: ["Payload", "Insert", "Profile", "Duration"],
              splitArea: { show: false },
              axisLine: { show: false },
              axisTick: { show: false },
              axisLabel: { color: ink },
            },
            yAxis: {
              type: "category",
              data: ["Warm profile", "Prior run"],
              axisLine: { show: false },
              axisTick: { show: false },
              axisLabel: { color: ink },
            },
            visualMap: {
              show: false,
              min: 0,
              max: 2,
              inRange: { color: [colors.mint, colors.lavender, colors.peach] },
            },
            series: [
              {
                type: "heatmap",
                data: [
                  [0, 1, 0],
                  [1, 1, 1],
                  [2, 1, 0],
                  [3, 1, 0],
                  [0, 0, 2],
                  [1, 0, 2],
                  [2, 0, 2],
                  [3, 0, 2],
                ],
                label: {
                  show: true,
                  fontSize: compact ? 10 : 12,
                  color: colors.ink,
                  formatter: (p) => ["Match", "Changed", "No run"][p.value[2]],
                },
                itemStyle: {
                  borderWidth: 5,
                  borderColor: dark ? "#31585b" : "#faf5ee",
                  borderRadius: 5,
                },
                animationDelay: (p) => p * 70,
              },
            ],
          };
        else if (kind === "graph") {
          const nodes = [
            { name: "RPT-042", x: 20, y: 120, itemStyle: { color: "#f6ebdd" } },
            {
              name: "PL-04\nPayload matches",
              x: 190,
              y: 45,
              itemStyle: { color: colors.mint },
            },
            {
              name: "AMB-M01\nPrior profile",
              x: 190,
              y: 195,
              itemStyle: { color: colors.lavender },
            },
            {
              name: "AMB-W02\nNo matching evidence",
              x: 380,
              y: 120,
              itemStyle: { color: colors.peach },
            },
          ];
          option = {
            ...base,
            tooltip: {
              ...base.tooltip,
              trigger: "item",
              formatter: (p) => p.data.name || "Source-supported relationship",
            },
            series: [
              {
                type: "graph",
                layout: "none",
                roam: false,
                symbol: "roundRect",
                symbolSize:
                  compact || ref.current.clientWidth < 450
                    ? [85, 48]
                    : [120, 62],
                label: {
                  show: true,
                  fontSize: compact || ref.current.clientWidth < 450 ? 10 : 12,
                  color: colors.ink,
                  lineHeight: 17,
                },
                edgeSymbol: ["none", "arrow"],
                edgeSymbolSize: 7,
                lineStyle: {
                  color: dark ? "#f6ebdd" : colors.teal,
                  width: 2,
                  curveness: 0.08,
                  opacity: 0.7,
                },
                data: nodes.map((node, i) => ({
                  ...node,
                  itemStyle: {
                    ...node.itemStyle,
                    opacity: i === 0 || step >= (i === 3 ? 2 : 1) ? 1 : 0.14,
                  },
                  label: {
                    show: true,
                    opacity: i === 0 || step >= (i === 3 ? 2 : 1) ? 1 : 0,
                  },
                })),
                links:
                  step > 0
                    ? [
                        { source: "RPT-042", target: "PL-04\nPayload matches" },
                        { source: "RPT-042", target: "AMB-M01\nPrior profile" },
                      ]
                    : [],
                left: "20%",
                right: "20%",
                top: "18%",
                bottom: "18%",
                animationDelay: (p) => p * 250,
              },
            ],
          };
        } else
          option = {
            ...base,
            grid: { left: 110, right: 30, top: 15, bottom: 35 },
            xAxis: {
              type: "value",
              max: 72,
              axisLabel: { color: ink, formatter: "{value} h" },
              splitLine: { lineStyle: { color: line, type: "dashed" } },
            },
            yAxis: {
              type: "category",
              data: ["Insert relevance", "Warm profile"],
              axisLabel: { color: ink },
              axisTick: { show: false },
              axisLine: { show: false },
            },
            series: [
              {
                type: "bar",
                data: [
                  { value: 72, itemStyle: { color: colors.lavender } },
                  { value: 72, itemStyle: { color: colors.peach } },
                ],
                barWidth: 30,
                label: {
                  show: true,
                  position: "inside",
                  color: colors.ink,
                  formatter: (p) =>
                    p.dataIndex === 0
                      ? "Engineering assessment"
                      : "Draft · not executed",
                },
                itemStyle: { borderRadius: 3 },
              },
            ],
          };
        chart.setOption(option);
        observer = new ResizeObserver(() => chart.resize());
        observer.observe(ref.current);
      })
      .catch(() => {
        if (!cancelled) setChartError(true);
      });
    return () => {
      cancelled = true;
      observer?.disconnect();
      api.current?.dispose();
      api.current = null;
    };
  }, [active, kind, mode, dark, step, replay, compact, reducedMotion]);
  const caption =
    kind === "profile"
      ? "Illustrative ambient profile, not physical test readings."
      : kind === "matrix"
        ? "Field comparison only. Matching fields do not establish qualification."
        : kind === "graph"
          ? "Connections identify contextual evidence. The warm profile has no matching run."
          : "Proposed 72-hour scope. No chamber is booked and no test is executed.";
  return (
    <div className={`data-viz ${dark ? "on-dark" : ""}`}>
      <div
        ref={ref}
        role="img"
        aria-label={`${kind} visualization. ${caption}`}
        style={{ height }}
      />
      {chartError && (
        <p className="chart-error" role="status">
          Visualization unavailable. Inspect the underlying data below.
        </p>
      )}
      <div className="chart-caption">
        <span>{caption}</span>
        <button
          type="button"
          aria-label="Replay visualization"
          onClick={() => setReplay((v) => v + 1)}
        >
          <ArrowsClockwise size={16} />
        </button>
      </div>
      <details open={table} onToggle={(e) => setTable(e.currentTarget.open)}>
        <summary>
          View underlying data <CaretDown size={12} />
        </summary>
        {kind === "profile" ? (
          <div className="chart-data">
            <table>
              <thead>
                <tr>
                  <th>Hour</th>
                  <th>Ambient °C</th>
                </tr>
              </thead>
              <tbody>
                {profiles[mode].map((v, i) => (
                  <tr key={i}>
                    <td>{i * 6}</td>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="data-text">
            RPT-042: payload PL-04 matches; tested insert IN-A differs from
            proposed IN-B; prior profile AMB-M01; duration 72 hours. AMB-W02: no
            matching evidence. Insert relevance: engineering assessment open.
          </p>
        )}
      </details>
    </div>
  );
}
