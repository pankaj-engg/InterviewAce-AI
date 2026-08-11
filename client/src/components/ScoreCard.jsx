import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function ScoreChart({ interviews }) {
  const data = interviews.map((item, index) => ({
    interview: index + 1,
    score: item.score,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="interview" />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="score"
          stroke="#4F46E5"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default ScoreChart;