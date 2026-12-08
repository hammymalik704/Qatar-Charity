import { useState } from "react";
import Reveal from "../../common/reveal";
import CountUp, { useInView } from "../../common/countup";
import { TableToolbar } from "../../common/dashboardui";

const stats = [
  { label: "Total Donations", end: 1.2, decimals: 1, prefix: "$", suffix: "M" },
  { label: "Active Campaigns", end: 45 },
  { label: "Registered Charities", end: 120 },
  { label: "Beneficiaries", end: 8540 },
];

const categories = ["Medical", "Education", "Emergency"];

const top = [
  { name: "Health Aid", category: "Medical", end: 250 },
  { name: "Education Fund", category: "Education", end: 180 },
  { name: "Relief Packages", category: "Emergency", end: 120 },
];

const allMonths = ["Jan", "Feb", "Mar", "Apr", "May"];
const allData = [20000, 35000, 28000, 42000, 51000];
const periods = { "Last 3 Months": 3, "Last 2 Months": 2 };
const levels = [0, 15000, 30000, 45000, 60000];
const plot = { left: 65, right: 527, top: 21, bottom: 282 };

const py = (v) => plot.bottom - (v / 60000) * (plot.bottom - plot.top);

function smooth(points) {
  const n = points.length;
  const dx = [];
  const s = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = points[i + 1][0] - points[i][0];
    s[i] = (points[i + 1][1] - points[i][1]) / dx[i];
  }
  const m = [s[0]];
  for (let i = 1; i < n - 1; i++) {
    m[i] =
      s[i - 1] * s[i] <= 0 ? 0 : (2 * s[i - 1] * s[i]) / (s[i - 1] + s[i]);
  }
  m[n - 1] = s[n - 2];
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    d += ` C${x0 + dx[i] / 3},${y0 + (m[i] * dx[i]) / 3} ${x1 - dx[i] / 3},${
      y1 - (m[i + 1] * dx[i]) / 3
    } ${x1},${y1}`;
  }
  return d;
}

function TrendChart({ count }) {
  const [ref, seen] = useInView(0.3);
  const [hover, setHover] = useState(null);

  const months = allMonths.slice(-count);
  const data = allData.slice(-count);
  const px = (i) =>
    plot.left + (i * (plot.right - plot.left)) / (months.length - 1);
  const points = data.map((v, i) => [px(i), py(v)]);
  const curve = smooth(points);

  return (
    <svg
      ref={ref}
      viewBox="0 0 548 317"
      className="block h-auto w-full"
      role="img"
      aria-label={`Donation trends from ${months[0]} to ${months[months.length - 1]}`}
    >
      {levels.map((level) => (
        <line
          key={level}
          x1={plot.left}
          x2={plot.right}
          y1={py(level)}
          y2={py(level)}
          stroke="#e5e7eb"
          strokeDasharray="3 3"
        />
      ))}
      {months.map((month, i) => (
        <line
          key={month}
          x1={px(i)}
          x2={px(i)}
          y1={plot.top}
          y2={plot.bottom}
          stroke="#e5e7eb"
          strokeDasharray="3 3"
        />
      ))}

      <line
        x1={plot.left}
        x2={plot.left}
        y1={plot.top}
        y2={plot.bottom}
        stroke="#4e3427"
        strokeOpacity="0.8"
      />
      <line
        x1={plot.left}
        x2={plot.right}
        y1={plot.bottom}
        y2={plot.bottom}
        stroke="#4e3427"
        strokeOpacity="0.8"
      />

      {levels.map((level) => (
        <g key={level}>
          <line
            x1={plot.left - 6}
            x2={plot.left}
            y1={py(level)}
            y2={py(level)}
            stroke="#4e3427"
            strokeOpacity="0.8"
          />
          <text
            x={plot.left - 9}
            y={py(level) + 5.5}
            textAnchor="end"
            fontSize="16"
            fill="#4e3427"
          >
            {level}
          </text>
        </g>
      ))}

      {months.map((month, i) => (
        <g key={month}>
          <line
            x1={px(i)}
            x2={px(i)}
            y1={plot.bottom}
            y2={plot.bottom + 6}
            stroke="#4e3427"
            strokeOpacity="0.8"
          />
          <text
            x={px(i)}
            y={plot.bottom + 24}
            textAnchor="middle"
            fontSize="16"
            fill="#4e3427"
          >
            {month}
          </text>
        </g>
      ))}

      <path
        d={curve}
        pathLength="1"
        fill="none"
        stroke="#722f37"
        strokeWidth="2.5"
        strokeLinecap="round"
        style={{
          strokeDasharray: 1,
          strokeDashoffset: seen ? 0 : 1,
          transition: "stroke-dashoffset 2000ms ease-out",
        }}
      />

      {points.map(([x, y], i) => (
        <g
          key={months[i]}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(null)}
          className="cursor-pointer"
        >
          <circle cx={x} cy={y} r="18" fill="transparent" />
          <circle
            cx={x}
            cy={y}
            r={hover === i ? 6 : 4}
            fill="#ffffff"
            stroke="#722f37"
            strokeWidth="2"
            style={{
              opacity: seen ? 1 : 0,
              transition: "opacity 500ms ease-out",
              transitionDelay: `${300 + i * 400}ms`,
            }}
          />
        </g>
      ))}

      {hover !== null && (
        <g pointerEvents="none">
          <rect
            x={Math.min(Math.max(points[hover][0] - 36, 4), 472)}
            y={points[hover][1] - 40}
            width="72"
            height="26"
            rx="6"
            fill="#722f37"
          />
          <text
            x={Math.min(Math.max(points[hover][0], 40), 508)}
            y={points[hover][1] - 22}
            textAnchor="middle"
            fontSize="14"
            fontWeight="600"
            fill="#ffffff"
          >
            ${data[hover].toLocaleString("en-US")}
          </text>
        </g>
      )}
    </svg>
  );
}

export default function Overview() {
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("");
  const [category, setCategory] = useState("");

  const q = query.trim().toLowerCase();
  const has = (...values) =>
    !q || values.some((value) => String(value).toLowerCase().includes(q));

  const shownStats = stats.filter((item) => has(item.label));
  const shownTop = top.filter(
    (item) => (!category || item.category === category) && has(item.name, item.category)
  );
  const showChart = has("Donation Trends", ...allMonths);
  const count = periods[period] ?? allMonths.length;

  const clearAll = () => {
    setQuery("");
    setPeriod("");
    setCategory("");
  };

  const toolbarFilters = [
    {
      key: "period",
      label: "Period",
      value: period,
      options: Object.keys(periods),
      onChange: setPeriod,
    },
    {
      key: "category",
      label: "Category",
      value: category,
      options: categories,
      onChange: setCategory,
    },
  ];

  return (
    <>
      <TableToolbar
        query={query}
        onQuery={setQuery}
        filters={toolbarFilters}
        shown={shownStats.length + shownTop.length + (showChart ? 1 : 0)}
        total={stats.length + top.length + 1}
        onClear={clearAll}
        placeholder="Search stats, trends, campaigns..."
      />

      {shownStats.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {shownStats.map((item, index) => (
            <Reveal
              key={item.label}
              animation="up"
              delay={index * 120}
              className="h-full"
            >
              <div className="h-full cursor-default rounded-2xl bg-white px-6 pb-5 pt-6 shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-xl">
                <p className="text-sm leading-5 text-[#6b7280]">{item.label}</p>
                <p className="text-[28px] font-bold leading-9 text-[#722f37]">
                  <CountUp
                    end={item.end}
                    decimals={item.decimals}
                    prefix={item.prefix}
                    suffix={item.suffix}
                  />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      <div
        className={`grid grid-cols-1 gap-6 xl:grid-cols-2 ${
          shownStats.length > 0 ? "mt-12" : "mt-2"
        }`}
      >
        {showChart && (
          <Reveal animation="left" className="h-full">
            <div className="h-full rounded-2xl bg-white p-6 shadow-md transition duration-500 hover:shadow-xl">
              <h2 className="text-xl font-semibold leading-7 text-[#4e3427]">
                Donation Trends
              </h2>
              <TrendChart key={count} count={count} />
            </div>
          </Reveal>
        )}

        <Reveal
          animation="right"
          className={`h-full ${showChart ? "" : "xl:col-span-2"}`}
        >
          <div className="h-full rounded-2xl bg-white p-6 shadow-md transition duration-500 hover:shadow-xl">
            <h2 className="text-xl font-semibold leading-7 text-[#4e3427]">
              Top Campaigns
            </h2>
            <ul className="mt-3 flex flex-col">
              {shownTop.length === 0 && (
                <li className="py-3 text-base text-[#4b5563]">
                  No matching campaigns found.
                </li>
              )}
              {shownTop.map((item) => (
                <li
                  key={item.name}
                  className="-mx-3 flex cursor-default items-center justify-between rounded-lg px-3 py-1 text-lg text-[#111827] transition duration-300 ltr:hover:translate-x-1 rtl:hover:-translate-x-1 hover:bg-[#f3efec]"
                >
                  <span>{item.name}</span>
                  <span>
                    <CountUp end={item.end} prefix="$" suffix="K" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </>
  );
}