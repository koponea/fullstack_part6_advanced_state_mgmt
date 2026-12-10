import { useValues } from "../store"
import StatisticLine from "./StatisticLine"

const Statistics = () => {
  const {
    good, neutral, bad, all, average, positive,
  } = useValues()

  return (
    <div>
      <h2>statistics</h2>
      {(all != 0)
        ?
        <table>
          <tbody>
            <StatisticLine text='good' value={good} />
            <StatisticLine text='neutral' value={neutral} />
            <StatisticLine text='bad' value={bad} />
            <StatisticLine text='all' value={all} />
            <StatisticLine text='average' value={average} />
            <StatisticLine text='positive' value={positive} />
          </tbody>
        </table>
        : <h3>No feedback given</h3>
      }
    </div>
  )
}

export default Statistics
