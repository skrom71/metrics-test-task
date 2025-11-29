import {
	BadRequestException,
	Injectable,
	NotFoundException
} from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { UpdateGeneralMetricDto } from './dto/update-general-metric.dto'
import { MetricType } from '@prisma/client'

@Injectable()
export class MetricsService {
	constructor(private readonly prismaService: PrismaService) {}

	async generalMetric() {
		return this.prismaService.generalMetric.findMany()
	}

	async updateGeneralMetric(dto: UpdateGeneralMetricDto) {
		const existingMetric = await this.prismaService.generalMetric.findUnique({
			where: { metricType: dto.metricType }
		})

		if (!existingMetric) {
			throw new NotFoundException('Metric not found')
		}

		if (!dto.current && !dto.change) {
			throw new BadRequestException(
				'At least one of value or change must be provided.'
			)
		}

		const updatedMetric = await this.prismaService.generalMetric.update({
			where: { metricType: dto.metricType },
			data: {
				current: dto.current ?? existingMetric.current,
				change: dto.change ?? existingMetric.change
			}
		})
		return this.generalMetric()
	}

	async followers() {
		const followers = await this.prismaService.followers.findMany({
			orderBy: { date: 'asc' }
		})

		return followers
	}

	async viewSources() {
		const viewSources = await this.prismaService.viewSources.findMany({
			orderBy: { date: 'asc' }
		})

		return viewSources
	}

	async languages() {
		const languages = await this.prismaService.languages.findMany({
			orderBy: { date: 'asc' }
		})

		return languages
	}

	async activities() {
		const activities = await this.prismaService.activities.findMany({
			orderBy: { date: 'asc' }
		})

		return activities
	}
}
