import {
	Stat,
	type Statistics,
	useLiveStatisticsSubscription,
	useStatisticsQuery,
} from '@/__generated__/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo-options.api'
import { useState } from 'react'

export const useLiveStatistics = () => {
	const [statistics, setStatistics] = useState<Statistics>({
		cases: 0,
		contracts: 0,
	})

	useLiveStatisticsSubscription({
		onData: ({ data }) => {
			const statistic = data?.data?.liveStatistics

			if (!statistic || data.error) return

			const isCase = statistic.stat === Stat.Case

			setStatistics((prev) => ({
				...prev,
				...(isCase
					? {
							cases: prev.cases + statistic.increment,
					  }
					: {
							contracts: prev.contracts + statistic.increment,
					  }),
			}))
		},
	})

	const { loading, error } = useStatisticsQuery({
		...APOLLO_OPTIONS,
		onCompleted: ({ statistics }) => setStatistics(statistics),
	})

	return {
		...statistics,
		isLoading: loading || !!error,
	}
}
