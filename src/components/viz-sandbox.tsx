import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle, Check, Copy, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Row = { label: string; value: number };

type Dataset = {
  id: string;
  name: string;
  unit: string;
  source: string;
  kind: "series" | "category";
  suggested: ChartType;
  rows: Row[];
};

type ChartType = "line" | "bar" | "area" | "pie";

const datasets: Dataset[] = [
  {
    id: "cpi",
    name: "CPI retail inflation, monthly",
    unit: "% year-on-year",
    source: "NSO, Consumer Price Index release",
    kind: "series",
    suggested: "line",
    rows: [
      { label: "Jan", value: 5.1 },
      { label: "Feb", value: 5.09 },
      { label: "Mar", value: 4.85 },
      { label: "Apr", value: 4.83 },
      { label: "May", value: 4.75 },
      { label: "Jun", value: 5.08 },
      { label: "Jul", value: 3.54 },
      { label: "Aug", value: 3.65 },
      { label: "Sep", value: 5.49 },
      { label: "Oct", value: 6.21 },
      { label: "Nov", value: 5.48 },
      { label: "Dec", value: 5.22 },
    ],
  },
  {
    id: "iip",
    name: "IIP growth by sector",
    unit: "% year-on-year",
    source: "NSO, Index of Industrial Production",
    kind: "category",
    suggested: "bar",
    rows: [
      { label: "Mining", value: 1.4 },
      { label: "Manufacturing", value: 4.1 },
      { label: "Electricity", value: 6.3 },
      { label: "Primary", value: 2.7 },
      { label: "Capital goods", value: 5.9 },
      { label: "Consumer durables", value: 8.5 },
    ],
  },
  {
    id: "plfs",
    name: "Unemployment rate by state",
    unit: "% of labour force",
    source: "NSO, Periodic Labour Force Survey",
    kind: "category",
    suggested: "bar",
    rows: [
      { label: "Kerala", value: 7.2 },
      { label: "Maharashtra", value: 3.1 },
      { label: "Bihar", value: 3.9 },
      { label: "Gujarat", value: 1.8 },
      { label: "Odisha", value: 4.4 },
      { label: "Punjab", value: 5.6 },
      { label: "Assam", value: 5.1 },
    ],
  },
];

const palettes = {
  official: { name: "Official blue", colors: ["#2563eb", "#0ea5e9", "#1e40af", "#38bdf8", "#1d4ed8", "#7dd3fc", "#3b82f6"], safe: true },
  ember: { name: "Ember warm", colors: ["#f59e0b", "#ea580c", "#b45309", "#fbbf24", "#c2410c", "#fdba74", "#92400e"], safe: true },
  redgreen: { name: "Red / green", colors: ["#dc2626", "#16a34a", "#ef4444", "#22c55e", "#b91c1c", "#15803d", "#f87171"], safe: false },
} as const;

type PaletteKey = keyof typeof palettes;

const chartTypes: { id: ChartType; label: string }[] = [
  { id: "line", label: "Line" },
  { id: "bar", label: "Bar" },
  { id: "area", label: "Area" },
  { id: "pie", label: "Pie" },
];

type Critique = { ok: boolean; text: string };

export function VizSandbox({ initialDataset = "cpi" }: { initialDataset?: string }) {
  const [datasetId, setDatasetId] = useState(initialDataset);
  const [type, setType] = useState<ChartType>("line");
  const [zeroBaseline, setZeroBaseline] = useState(true);
  const [grid, setGrid] = useState(true);
  const [labels, setLabels] = useState(false);
  const [sorted, setSorted] = useState(false);
  const [palette, setPalette] = useState<PaletteKey>("official");
  const [title, setTitle] = useState("Retail inflation eased through the second quarter");
  const [source, setSource] = useState("");
  const [annotation, setAnnotation] = useState(true);
  const [copied, setCopied] = useState(false);

  const dataset = datasets.find((d) => d.id === datasetId) ?? datasets[0]!;
  const colors = palettes[palette].colors;

  const data = useMemo(() => {
    const rows = [...dataset.rows];
    if (sorted) rows.sort((a, b) => b.value - a.value);
    return rows;
  }, [dataset, sorted]);

  const mean = useMemo(
    () => data.reduce((a, r) => a + r.value, 0) / Math.max(data.length, 1),
    [data],
  );

  const critique = useMemo<Critique[]>(() => {
    const list: Critique[] = [];

    if (type === "pie") {
      list.push({
        ok: false,
        text:
          dataset.kind === "series"
            ? "A pie cannot show change over time — the categories are months, not parts of a whole."
            : "Pie slices are read by angle, the least accurate channel. Use bars to compare these categories.",
      });
    } else if (type === dataset.suggested) {
      list.push({
        ok: true,
        text: `${type === "line" ? "A line" : "Bars"} suit this series: ${dataset.kind === "series" ? "change over time is read as slope" : "levels are compared on a shared axis"}.`,
      });
    } else if (type === "area" && dataset.kind === "series") {
      list.push({ ok: true, text: "An area chart is acceptable here, though the fill adds no information beyond the line." });
    } else {
      list.push({ ok: false, text: `A ${type} chart fights this data. The recommended encoding is ${dataset.suggested}.` });
    }

    if (type === "bar" || type === "area") {
      list.push(
        zeroBaseline
          ? { ok: true, text: "Value axis starts at zero, so lengths and areas are proportional to the values." }
          : { ok: false, text: "Bars and areas encode magnitude by size — a truncated axis exaggerates differences." },
      );
    } else if (type === "line") {
      list.push({
        ok: true,
        text: zeroBaseline
          ? "Zero baseline on a line is safe, but zooming in often reveals the movement better."
          : "A truncated axis is legitimate on a line chart because the reader interprets slope, not length.",
      });
    }

    list.push(
      palettes[palette].safe
        ? { ok: true, text: `${palettes[palette].name} is readable for colour-vision-deficient viewers.` }
        : { ok: false, text: "Red-versus-green is unreadable for roughly one in twelve men. Pick a perceptually safe palette." },
    );

    list.push(
      title.trim().length > 25
        ? { ok: true, text: "The title states a finding rather than restating the axis." }
        : { ok: false, text: "Write a headline that says what the reader should notice, not just the indicator name." },
    );

    list.push(
      source.trim().length > 3
        ? { ok: true, text: "Source line present — required on every published release graphic." }
        : { ok: false, text: "Add a source line. No official chart may be published without attribution." },
    );

    if (dataset.kind === "category") {
      list.push(
        sorted
          ? { ok: true, text: "Categories are sorted by value, so rank is readable at a glance." }
          : { ok: false, text: "Unsorted categories force the reader to compare bar lengths manually." },
      );
    } else {
      list.push(
        annotation
          ? { ok: true, text: "The average reference line gives the reader a benchmark." }
          : { ok: false, text: "Add a reference line or annotation so the movement has context." },
      );
    }

    if (labels && data.length > 8) {
      list.push({ ok: false, text: "Data labels on every one of many points create clutter — label only the extremes." });
    }

    return list;
  }, [type, dataset, zeroBaseline, palette, title, source, sorted, annotation, labels, data.length]);

  const score = Math.round((critique.filter((c) => c.ok).length / critique.length) * 100);

  const brief = [
    `Chart brief — ${dataset.name}`,
    `Headline: ${title || "(missing)"}`,
    `Encoding: ${type} · ${dataset.unit}`,
    `Axis: ${zeroBaseline ? "zero baseline" : "truncated"} · Palette: ${palettes[palette].name}`,
    `Source: ${source || "(missing)"}`,
    `Design score: ${score}/100`,
  ].join("\n");

  const reset = () => {
    setType(dataset.suggested);
    setZeroBaseline(true);
    setGrid(true);
    setLabels(false);
    setSorted(dataset.kind === "category");
    setPalette("official");
    setAnnotation(true);
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            Interactive sandbox
          </p>
          <h3 className="font-display text-lg font-bold">Visualisation workbench</h3>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-bold",
              score >= 80
                ? "bg-mint/20 text-mint-foreground"
                : score >= 50
                  ? "bg-ember/20 text-ember-foreground"
                  : "bg-destructive/12 text-destructive",
            )}
          >
            Design score {score}
          </span>
          <Button variant="ghost" size="sm" className="rounded-xl" onClick={reset}>
            <RotateCcw className="size-3.5" /> Reset
          </Button>
        </div>
      </div>

      {/* Dataset picker */}
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {datasets.map((d) => (
          <button
            key={d.id}
            onClick={() => {
              setDatasetId(d.id);
              setSorted(d.kind === "category");
              setType(d.suggested);
            }}
            className={cn(
              "rounded-2xl border p-3 text-left transition-colors",
              d.id === dataset.id
                ? "border-primary/40 bg-primary/[0.06]"
                : "border-border hover:bg-secondary",
            )}
          >
            <span className="block text-xs font-bold leading-snug">{d.name}</span>
            <span className="mt-1 block text-[11px] text-muted-foreground">{d.unit}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_300px]">
        {/* Chart canvas */}
        <div className="rounded-2xl border border-border p-4">
          <p className="text-sm font-bold leading-snug">{title || "Untitled chart"}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {dataset.name} · {dataset.unit}
          </p>

          <div className="mt-4 h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {type === "pie" ? (
                <PieChart>
                  <Tooltip />
                  <Legend />
                  <Pie data={data} dataKey="value" nameKey="label" outerRadius={100} label={labels}>
                    {data.map((r, i) => (
                      <Cell key={r.label} fill={colors[i % colors.length]} />
                    ))}
                  </Pie>
                </PieChart>
              ) : type === "bar" ? (
                <BarChart data={data} margin={{ top: 12, right: 8, left: -12, bottom: 0 }}>
                  {grid ? <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} /> : null}
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    domain={zeroBaseline ? [0, "auto"] : ["dataMin - 0.4", "auto"]}
                    allowDataOverflow
                  />
                  <Tooltip />
                  {annotation ? (
                    <ReferenceLine y={Number(mean.toFixed(2))} stroke={colors[0]} strokeDasharray="4 4" />
                  ) : null}
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {data.map((r, i) => (
                      <Cell key={r.label} fill={colors[i % colors.length]} />
                    ))}
                    {labels ? <LabelList dataKey="value" position="top" fontSize={10} /> : null}
                  </Bar>
                </BarChart>
              ) : type === "area" ? (
                <AreaChart data={data} margin={{ top: 12, right: 8, left: -12, bottom: 0 }}>
                  {grid ? <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} /> : null}
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    domain={zeroBaseline ? [0, "auto"] : ["dataMin - 0.4", "auto"]}
                    allowDataOverflow
                  />
                  <Tooltip />
                  {annotation ? (
                    <ReferenceLine y={Number(mean.toFixed(2))} stroke={colors[2]} strokeDasharray="4 4" />
                  ) : null}
                  <Area
                    dataKey="value"
                    stroke={colors[0]}
                    fill={colors[0]}
                    fillOpacity={0.25}
                    strokeWidth={2}
                  >
                    {labels ? <LabelList dataKey="value" position="top" fontSize={10} /> : null}
                  </Area>
                </AreaChart>
              ) : (
                <LineChart data={data} margin={{ top: 12, right: 8, left: -12, bottom: 0 }}>
                  {grid ? <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} /> : null}
                  <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    domain={zeroBaseline ? [0, "auto"] : ["dataMin - 0.4", "dataMax + 0.4"]}
                    allowDataOverflow
                  />
                  <Tooltip />
                  {annotation ? (
                    <ReferenceLine y={Number(mean.toFixed(2))} stroke={colors[2]} strokeDasharray="4 4" />
                  ) : null}
                  <Line
                    dataKey="value"
                    stroke={colors[0]}
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  >
                    {labels ? <LabelList dataKey="value" position="top" fontSize={10} /> : null}
                  </Line>
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>

          <p className="mt-3 text-[11px] text-muted-foreground">
            {source ? `Source: ${source}` : "Source: not yet added"}
            {annotation ? ` · dashed line = average ${mean.toFixed(2)}` : ""}
          </p>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Chart type
            </p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {chartTypes.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setType(c.id)}
                  className={cn(
                    "rounded-xl border px-2 py-2 text-[11px] font-bold transition-colors",
                    type === c.id
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "border-border hover:bg-secondary",
                  )}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Palette
            </p>
            <div className="mt-2 space-y-1.5">
              {(Object.keys(palettes) as PaletteKey[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setPalette(k)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition-colors",
                    palette === k ? "border-primary/40 bg-primary/[0.06]" : "border-border hover:bg-secondary",
                  )}
                >
                  <span className="flex gap-0.5">
                    {palettes[k].colors.slice(0, 4).map((c) => (
                      <span key={c} className="size-3 rounded-full" style={{ backgroundColor: c }} />
                    ))}
                  </span>
                  {palettes[k].name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Options
            </p>
            <Toggle label="Zero baseline" on={zeroBaseline} set={setZeroBaseline} />
            <Toggle label="Gridlines" on={grid} set={setGrid} />
            <Toggle label="Data labels" on={labels} set={setLabels} />
            <Toggle label="Sort by value" on={sorted} set={setSorted} />
            <Toggle label="Average reference line" on={annotation} set={setAnnotation} />
          </div>

          <label className="block">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Headline
            </span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 h-9 w-full rounded-xl border border-border bg-card px-3 text-xs outline-none focus:ring-2 focus:ring-ring/40"
            />
          </label>

          <label className="block">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Source line
            </span>
            <input
              value={source}
              placeholder={dataset.source}
              onChange={(e) => setSource(e.target.value)}
              className="mt-1 h-9 w-full rounded-xl border border-border bg-card px-3 text-xs outline-none focus:ring-2 focus:ring-ring/40"
            />
          </label>
          <Button variant="secondary" size="sm" className="w-full rounded-xl" onClick={() => setSource(dataset.source)}>
            Use official source line
          </Button>
        </div>
      </div>

      {/* Critique */}
      <div className="mt-5 rounded-2xl border border-grape/25 bg-grape/[0.05] p-4">
        <p className="flex items-center gap-2 text-sm font-bold">
          <Sparkles className="size-4 text-grape" /> Live design critique
        </p>
        <ul className="mt-3 space-y-2">
          {critique.map((c) => (
            <li key={c.text} className="flex gap-2 text-[13px] leading-relaxed text-foreground/85">
              {c.ok ? (
                <Check className="mt-0.5 size-3.5 shrink-0 text-mint-foreground" />
              ) : (
                <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-ember-foreground" />
              )}
              {c.text}
            </li>
          ))}
        </ul>
        <Button variant="outline" size="sm" className="mt-4 rounded-xl" onClick={copyBrief}>
          <Copy className="size-3.5" /> {copied ? "Brief copied" : "Copy design brief"}
        </Button>
      </div>
    </div>
  );
}

function Toggle({
  label,
  on,
  set,
}: {
  label: string;
  on: boolean;
  set: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => set(!on)}
      className="flex w-full items-center justify-between rounded-xl border border-border px-2.5 py-2 text-[11px] font-semibold transition-colors hover:bg-secondary"
    >
      {label}
      <span
        className={cn(
          "grid h-4 w-7 place-items-center rounded-full transition-colors",
          on ? "bg-primary" : "bg-muted",
        )}
      >
        <span
          className={cn(
            "size-3 rounded-full bg-card transition-transform",
            on ? "translate-x-1.5" : "-translate-x-1.5",
          )}
        />
      </span>
    </button>
  );
}
