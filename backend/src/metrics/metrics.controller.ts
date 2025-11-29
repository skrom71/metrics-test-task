import { Body, Controller, Get, Param, Patch } from '@nestjs/common'
import { MetricsService } from './metrics.service'
import { UpdateGeneralMetricDto } from './dto/update-general-metric.dto'

@Controller('metrics')
export class MetricsController {
	constructor(private readonly metricsService: MetricsService) {}

	@Get('general')
	async generalMetrics() {
		return this.metricsService.generalMetric()
	}

	@Patch('update-general')
	async updateGeneralMetrics(@Body() dto: UpdateGeneralMetricDto) {
		return this.metricsService.updateGeneralMetric(dto)
	}

	@Get('followers')
	async followers() {
		return this.metricsService.followers()
	}

	@Get('view-sources')
	async viewSources() {
		return this.metricsService.viewSources()
	}

	@Get('languages')
	async languages() {
		return this.metricsService.languages()
	}

	@Get('activities')
	async activities() {
		return this.metricsService.activities()
	}
}
