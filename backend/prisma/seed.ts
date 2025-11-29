import {
	PrismaClient,
	MetricType,
	FollowersSource,
	ViewSourcesSource,
	LanguagesSource
} from '@prisma/client'

const prisma = new PrismaClient()

function generateLast100DaysDates(): Date[] {
	const dates: Date[] = []

	for (let i = 0; i < 100; i++) {
		const date = new Date()
		date.setHours(0, 0, 0, 0)
		date.setDate(date.getDate() - i)
		dates.push(date)
	}

	return dates
}

async function main() {
	console.log('Seeding...')

	const dates = generateLast100DaysDates()

	// ---- GENERAL METRICS ----
	await prisma.generalMetric.createMany({
		data: [
			{ metricType: MetricType.SUBSCRIBERS, current: 1200, change: 50 },
			{ metricType: MetricType.POST_VIEWS, current: 5000, change: 200 },
			{ metricType: MetricType.REACTIONS, current: 900, change: -20 },
			{ metricType: MetricType.NOTIFICATIONS, current: 100, change: 10 },
			{ metricType: MetricType.FORWARDING, current: 70, change: 5 }
		],
		skipDuplicates: true
	})

	// ---- FOLLOWERS ----
	await prisma.followers.createMany({
		data: dates.map(date => ({
			value: Math.floor(1 + Math.random() * 20),
			source:
				Math.random() > 0.3 ? FollowersSource.JOINED : FollowersSource.LEFT,
			date
		}))
	})

	const viewSourcesPool = [
		ViewSourcesSource.FOLLOWERS,
		ViewSourcesSource.URL,
		ViewSourcesSource.OTHER,
		ViewSourcesSource.CHANNELS,
		ViewSourcesSource.SEARCH,
		ViewSourcesSource.PM,
		ViewSourcesSource.GROUPS
	]

	// ---- VIEW SOURCES ----
	await prisma.viewSources.createMany({
		data: dates.map(date => ({
			value: Math.floor(200 + Math.random() * 2000),
			source:
				viewSourcesPool[Math.floor(Math.random() * viewSourcesPool.length)],
			date
		}))
	})

	const languagesPool = [
		LanguagesSource.RUSSION,
		LanguagesSource.ENGLISH,
		LanguagesSource.UKRAINIAN,
		LanguagesSource.ITALIAN,
		LanguagesSource.CHINESE,
		LanguagesSource.SPANISH,
		LanguagesSource.GERMAN
	]

	// ---- LANGUAGES ----
	await prisma.languages.createMany({
		data: dates.map(date => ({
			value: Math.floor(100 + Math.random() * 900),
			source: languagesPool[Math.floor(Math.random() * languagesPool.length)],
			date
		}))
	})

	// ---- ACTIVITY ----
	await prisma.activities.createMany({
		data: dates.map(date => ({
			value: Math.floor(20 + Math.random() * 120),
			source: 'BOT', // можно заменить enum
			date
		}))
	})

	console.log('Seeding Done!')
}

main()
	.then(() => prisma.$disconnect())
	.catch(async e => {
		console.error(e)
		await prisma.$disconnect()
		process.exit(1)
	})
