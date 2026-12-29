import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  getWebsiteAnalytics,
} from "../services/analyticsApi";

const RANGES = [
  7,
  14,
  30,
  90,
  365,
];

function safeNumber(value) {
  const number = Number(value);

  return Number.isFinite(number) &&
    number >= 0
    ? number
    : 0;
}

function StatCard({
  title,
  value,
  description,
  icon,
  iconClass,
}) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-black uppercase tracking-[0.1em] text-slate-400">
            {title}
          </p>

          <strong className="mt-3 block text-3xl font-black tracking-tight text-slate-950">
            {value}
          </strong>

          <p className="mt-2 text-xs leading-5 text-slate-500">
            {description}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${iconClass}`}
        >
          <i
            className={`fa-solid ${icon}`}
          />
        </div>
      </div>
    </article>
  );
}

function ChartTooltip({
  active,
  payload,
  label,
  number,
}) {
  if (
    !active ||
    !payload?.length
  ) {
    return null;
  }

  const views =
    payload.find(
      (item) =>
        item.dataKey === "views",
    )?.value || 0;

  const visitors =
    payload.find(
      (item) =>
        item.dataKey === "visitors",
    )?.value || 0;

  return (
    <div className="min-w-[190px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
      <p className="text-xs font-black text-slate-800">
        {label}
      </p>

      <div className="mt-3 space-y-2">
        <div className="flex justify-between gap-6 text-xs">
          <span className="text-slate-500">
            Page Views
          </span>

          <strong className="text-sky-700">
            {number.format(
              safeNumber(views),
            )}
          </strong>
        </div>

        <div className="flex justify-between gap-6 text-xs">
          <span className="text-slate-500">
            Daily Visitors
          </span>

          <strong className="text-emerald-700">
            {number.format(
              safeNumber(visitors),
            )}
          </strong>
        </div>
      </div>
    </div>
  );
}

export default function AdminAnalytics() {
  const [days, setDays] =
    useState(30);

  const [
    revision,
    setRevision,
  ] = useState(0);

  const [state, setState] =
    useState({
      loading: true,
      error: "",
      data: null,
    });

  const number = useMemo(
    () =>
      new Intl.NumberFormat(),
    [],
  );

  useEffect(() => {
    let active = true;

    setState({
      loading: true,
      error: "",
      data: null,
    });

    getWebsiteAnalytics(days)
      .then((data) => {
        if (!active) return;

        setState({
          loading: false,
          error: "",
          data,
        });
      })
      .catch((error) => {
        if (!active) return;

        setState({
          loading: false,
          error:
            error?.message ||
            "Unable to load analytics",
          data: null,
        });
      });

    return () => {
      active = false;
    };
  }, [
    days,
    revision,
  ]);

  if (state.loading) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-8 md:ml-64 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <div className="h-10 w-72 animate-pulse rounded-xl bg-slate-200" />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({
              length: 6,
            }).map(
              (_, index) => (
                <div
                  key={index}
                  className="h-36 animate-pulse rounded-3xl border border-slate-200 bg-white"
                />
              ),
            )}
          </div>
        </div>
      </main>
    );
  }

  if (state.error) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 md:ml-64">
        <div className="mx-auto max-w-xl rounded-3xl border border-rose-200 bg-white p-8 text-center shadow-sm">

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 font-black text-rose-600">
            !
          </div>

          <h1 className="mt-4 text-2xl font-black text-slate-950">
            Website Analytics
          </h1>

          <p className="mt-3 text-sm text-slate-600">
            {state.error}
          </p>

          <button
            type="button"
            onClick={() =>
              setRevision(
                (value) =>
                  value + 1,
              )
            }
            className="mt-5 rounded-xl bg-[#2FA8E1] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0A7FB8]"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  const data =
    state.data || {};

  const summary =
    data.summary || {};

  const chart =
    Array.isArray(data.chart)
      ? data.chart
      : [];

  const topPages =
    Array.isArray(data.topPages)
      ? data.topPages
      : [];

  const cards = [
    {
      title: "Today Views",

      value:
        summary.today
          ?.views,

      description: `${number.format(
        safeNumber(
          summary.today
            ?.visitors,
        ),
      )} unique visitors today`,

      icon: "fa-eye",

      iconClass:
        "bg-sky-50 text-sky-700",
    },

    {
      title: "Yesterday",

      value:
        summary.yesterday
          ?.views,

      description: `${number.format(
        safeNumber(
          summary.yesterday
            ?.visitors,
        ),
      )} daily visitors`,

      icon:
        "fa-clock-rotate-left",

      iconClass:
        "bg-slate-100 text-slate-700",
    },

    {
      title: "Last 7 Days",

      value:
        summary.last7Days
          ?.views,

      description: `${number.format(
        safeNumber(
          summary.last7Days
            ?.visitors,
        ),
      )} summed daily visitors`,

      icon:
        "fa-calendar-week",

      iconClass:
        "bg-emerald-50 text-emerald-700",
    },

    {
      title: "Last 30 Days",

      value:
        summary.last30Days
          ?.views,

      description: `${number.format(
        safeNumber(
          summary.last30Days
            ?.visitors,
        ),
      )} summed daily visitors`,

      icon:
        "fa-calendar-days",

      iconClass:
        "bg-violet-50 text-violet-700",
    },

    {
      title:
        "All-Time Views",

      value:
        summary.allTime
          ?.views,

      description:
        "Recorded public page views",

      icon:
        "fa-chart-line",

      iconClass:
        "bg-amber-50 text-amber-700",
    },

    {
      title:
        "All-Time Daily Visitors",

      value:
        summary.allTime
          ?.visitors,

      description:
        "Sum of unique visitors recorded per day",

      icon: "fa-users",

      iconClass:
        "bg-cyan-50 text-cyan-700",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-4 pb-16 pt-8 md:ml-64 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5">

              <span className="h-2 w-2 rounded-full bg-[#2FA8E1]" />

              <span className="text-[10px] font-black uppercase tracking-[0.14em] text-[#0A7FB8]">
                Public Website
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Website Analytics
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Daily public website
              traffic, visitors and
              most-viewed pages.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">

            <select
              value={days}
              onChange={(event) =>
                setDays(
                  Number(
                    event.target
                      .value,
                  ),
                )
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 outline-none focus:border-[#2FA8E1]"
            >
              {RANGES.map(
                (range) => (
                  <option
                    key={range}
                    value={range}
                  >
                    Last {range} days
                  </option>
                ),
              )}
            </select>

            <button
              type="button"
              onClick={() =>
                setRevision(
                  (value) =>
                    value + 1,
                )
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100"
            >
              <i className="fa-solid fa-rotate-right mr-2" />

              Refresh
            </button>
          </div>
        </div>

        {/* CARDS */}

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {cards.map(
            (card) => (
              <StatCard
                key={card.title}
                {...card}
                value={number.format(
                  safeNumber(
                    card.value,
                  ),
                )}
              />
            ),
          )}
        </section>

        {/* CHART */}

        <section className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          <div className="border-b border-slate-100 px-5 py-5 sm:px-7">

            <h2 className="text-lg font-black text-slate-950">
              Website Traffic
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Page views and daily
              unique visitors.
            </p>
          </div>

          <div className="p-4 sm:p-7">

            <div className="h-[380px] w-full">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <AreaChart
                  data={chart}
                  margin={{
                    top: 15,
                    right: 15,
                    left: -10,
                    bottom: 5,
                  }}
                >

                  <defs>

                    <linearGradient
                      id="analyticsViews"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#2FA8E1"
                        stopOpacity={
                          0.35
                        }
                      />

                      <stop
                        offset="100%"
                        stopColor="#2FA8E1"
                        stopOpacity={
                          0.02
                        }
                      />
                    </linearGradient>

                    <linearGradient
                      id="analyticsVisitors"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#059669"
                        stopOpacity={
                          0.25
                        }
                      />

                      <stop
                        offset="100%"
                        stopColor="#059669"
                        stopOpacity={
                          0.02
                        }
                      />
                    </linearGradient>

                  </defs>

                  <CartesianGrid
                    strokeDasharray="4 5"
                    vertical={false}
                    stroke="#e2e8f0"
                  />

                  <XAxis
                    dataKey="date"
                    axisLine={false}
                    tickLine={false}
                    minTickGap={25}
                    tick={{
                      fontSize: 10,
                      fill: "#64748b",
                    }}
                    tickFormatter={(
                      value,
                    ) =>
                      String(
                        value,
                      ).slice(5)
                    }
                  />

                  <YAxis
                    allowDecimals={
                      false
                    }
                    axisLine={false}
                    tickLine={false}
                    width={45}
                    tick={{
                      fontSize: 10,
                      fill: "#94a3b8",
                    }}
                  />

                  <Tooltip
                    content={(
                      props,
                    ) => (
                      <ChartTooltip
                        {...props}
                        number={
                          number
                        }
                      />
                    )}
                  />

                  <Legend />

                  <Area
                    type="monotone"
                    dataKey="views"
                    name="Page Views"
                    stroke="#2FA8E1"
                    strokeWidth={3}
                    fill="url(#analyticsViews)"
                    activeDot={{
                      r: 5,
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="visitors"
                    name="Daily Visitors"
                    stroke="#059669"
                    strokeWidth={2}
                    fill="url(#analyticsVisitors)"
                    activeDot={{
                      r: 4,
                    }}
                  />

                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* TOP PAGES */}

        <section className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-7">

            <div>
              <h2 className="text-lg font-black text-slate-950">
                Top Pages
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Most viewed public
                pages during the last
                30 days.
              </p>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-bold text-slate-500">
              {topPages.length} pages
            </span>
          </div>

          {!topPages.length ? (
            <div className="p-10 text-center text-sm text-slate-500">
              No public page views
              recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-slate-100">

              {topPages.map(
                (
                  page,
                  index,
                ) => {

                  const maximum =
                    safeNumber(
                      topPages[0]
                        ?.views,
                    ) || 1;

                  const percentage =
                    Math.max(
                      4,
                      (safeNumber(
                        page.views,
                      ) /
                        maximum) *
                        100,
                    );

                  return (
                    <div
                      key={`${page.path}-${index}`}
                      className="px-5 py-4 sm:px-7"
                    >

                      <div className="flex items-center gap-4">

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-black text-slate-500">
                          {index + 1}
                        </span>

                        <div className="min-w-0 flex-1">

                          <div className="flex items-center justify-between gap-4">

                            <span className="truncate text-sm font-bold text-slate-800">
                              {page.path}
                            </span>

                            <strong className="text-sm font-black text-[#0A7FB8]">
                              {number.format(
                                safeNumber(
                                  page.views,
                                ),
                              )}
                            </strong>
                          </div>

                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">

                            <div
                              className="h-full rounded-full bg-[#2FA8E1]"
                              style={{
                                width:
                                  `${percentage}%`,
                              }}
                            />

                          </div>
                        </div>
                      </div>
                    </div>
                  );
                },
              )}

            </div>
          )}
        </section>

        <p className="mt-5 text-xs leading-5 text-slate-400">
          Public website analytics
          only. Anonymous visitor
          identifiers are used for
          daily counting. Raw IP
          addresses are not shown or
          stored by this analytics
          feature.
        </p>

      </div>
    </main>
  );
}