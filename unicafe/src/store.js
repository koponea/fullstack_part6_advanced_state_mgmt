import { create } from 'zustand'
import { useShallow } from "zustand/react/shallow" // only when real value changes

const useUnicafeStore = create(set => ({
    good: 0,
    neutral: 0,
    bad: 0,
    all: 0,
    average: 0,
    positive: 0,
    actions: {
        rateGood: () => set(state => ({
            all: state.all + 1, // works directly in next?
            good: state.good + 1,
            average: (state.good + 1 - state.bad) / (state.all + 1),
            positive: (state.good + 1) * 100 / (state.all + 1),
        })),
        rateNeutral: () => set(state => ({
            all: state.all + 1,
            neutral: state.neutral + 1,
            average: (state.good - state.bad) / (state.all + 1),
            positive: state.good * 100 / (state.all + 1),
        })),
        rateBad: () => set(state => ({
            all: state.all + 1,
            bad: state.bad + 1,
            average: (state.good - (state.bad + 1)) / (state.all + 1),
            positive: state.good * 100 / (state.all + 1),
        })),
    }

}))

export const useRatingControls = () => useUnicafeStore(state => state.actions)
export const useValues = () => useUnicafeStore(useShallow((state) => ({
    good: state.good,
    neutral: state.neutral,
    bad: state.bad,
    all: state.all,
    average: state.average,
    positive: state.positive,
})))