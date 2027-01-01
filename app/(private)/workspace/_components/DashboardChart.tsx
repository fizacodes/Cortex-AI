
"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type DashboardChartsProps = {
  taskStatus: {
    todo: number;
    inProgress: number;
    done: number;
  };
  weeklyActivity: {
    day: string;
    completed: number;
  }[];
};

const STATUS_COLORS = {
  done: "#16A085",
  inProgress: "#2463A6",
  todo: "#E5A03B",
};

export default function DashboardCharts({
  taskStatus,
  weeklyActivity,
}: DashboardChartsProps) {
  const statusData = [
    {
      name: "Completed",
      value: taskStatus.done,
      color: STATUS_COLORS.done,
    },
    {
      name: "In Progress",
      value: taskStatus.inProgress,
      color: STATUS_COLORS.inProgress,
    },
    {
      name: "To Do",
      value: taskStatus.todo,
      color: STATUS_COLORS.todo,
    },
  ];

  const totalTasks =
    taskStatus.done +
    taskStatus.inProgress +
    taskStatus.todo;

  const completedPercentage =
    totalTasks > 0
      ? Math.round((taskStatus.done / totalTasks) * 100)
      : 0;

  return (
    <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">

      {/* Task Status Chart */}
      <div className="rounded-xl border border-[#D5DCE5] bg-white p-5 shadow-sm">

        <div className="mb-5">
          <h2 className="text-base font-semibold text-[#202B38]">
            Task Overview
          </h2>

          <p className="mt-1 text-sm font-medium text-[#536171]">
            Distribution of tasks by their current status.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">

          {/* Donut Chart */}
          <div className="relative h-[210px] w-full max-w-[230px]">

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={88}
                  paddingAngle={totalTasks > 0 ? 4 : 0}
                  stroke="none"
                >
                  {statusData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) => [
                    value,
                    "Tasks",
                  ]}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #C8D1DC",
                    fontSize: "13px",
                    color: "#202B38",
                    fontWeight: 600,
                    backgroundColor: "#FFFFFF",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Content */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-[#202B38]">
                {totalTasks}
              </span>

              <span className="text-xs font-semibold text-[#536171]">
                Total Tasks
              </span>
            </div>

          </div>

          {/* Chart Legend */}
          <div className="w-full space-y-4 sm:w-auto">

            {statusData.map((item) => {
              const percentage =
                totalTasks > 0
                  ? Math.round(
                      (item.value / totalTasks) * 100
                    )
                  : 0;

              return (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-5"
                >
                  <div className="flex items-center gap-2.5">

                    <span
                      className="h-3 w-3 rounded-full"
                      style={{
                        backgroundColor: item.color,
                      }}
                    />

                    <span className="text-sm font-medium text-[#202B38]">
                      {item.name}
                    </span>

                  </div>

                  <div className="text-right">

                    <span className="text-sm font-bold text-[#202B38]">
                      {item.value}
                    </span>

                    <span className="ml-1.5 text-xs font-semibold text-[#536171]">
                      ({percentage}%)
                    </span>

                  </div>
                </div>
              );
            })}

            <div className="border-t border-[#D5DCE5] pt-3">

              <p className="text-xs font-semibold text-[#536171]">
                Overall completion
              </p>

              <p className="mt-1 text-xl font-bold text-[#137C68]">
                {completedPercentage}%
              </p>

            </div>

          </div>
        </div>
      </div>

      {/* Weekly Activity Chart */}
      <div className="rounded-xl border border-[#D5DCE5] bg-white p-5 shadow-sm">

        <div className="mb-5">
          <h2 className="text-base font-semibold text-[#202B38]">
            Weekly Activity
          </h2>

          <p className="mt-1 text-sm font-medium text-[#536171]">
            Tasks completed throughout this week.
          </p>
        </div>

        {/* Bar Chart */}
        <div className="h-[250px] w-full">

          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={weeklyActivity}
              margin={{
                top: 10,
                right: 5,
                left: -20,
                bottom: 0,
              }}
              barSize={25}
            >

              <CartesianGrid
                stroke="#E1E6ED"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#536171",
                  fontSize: 12,
                  fontWeight: 500,
                }}
                dy={10}
              />

              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#536171",
                  fontSize: 12,
                  fontWeight: 500,
                }}
              />

              <Tooltip
                cursor={{ fill: "#F3F6F9" }}
                formatter={(value) => [
                  value,
                  "Completed",
                ]}
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #C8D1DC",
                  fontSize: "13px",
                  color: "#202B38",
                  fontWeight: 600,
                  backgroundColor: "#FFFFFF",
                }}
              />

              <Bar
                dataKey="completed"
                name="Completed Tasks"
                fill="#2463A6"
                radius={[5, 5, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>

        </div>

        {/* Chart Legend */}
        <div className="mt-3 flex items-center gap-2">

          <span className="h-2.5 w-2.5 rounded-sm bg-[#2463A6]" />

          <span className="text-xs font-semibold text-[#536171]">
            Completed tasks
          </span>

        </div>

      </div>
    </section>
  );
}
