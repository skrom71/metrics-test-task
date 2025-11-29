import { MetricType } from '@prisma/client'
import {
	IsEnum,
	IsNotEmpty,
	IsNumber,
	Min,
	Max,
	Validate,
	ValidationArguments,
	ValidatorConstraint,
	ValidatorConstraintInterface
} from 'class-validator'

@ValidatorConstraint({ name: 'ChangeInRange', async: false })
class ChangeInRange implements ValidatorConstraintInterface {
	validate(change: number, args: ValidationArguments) {
		const obj = args.object as any
		if (change === undefined || obj.current === undefined) return true

		return change >= 0 && change <= obj.current
	}

	defaultMessage(args: ValidationArguments) {
		return 'Change must be between 0 and current value.'
	}
}

export class UpdateGeneralMetricDto {
	@IsNotEmpty({ message: 'Metric type is required.' })
	@IsEnum(MetricType, { message: 'Invalid metric type.' })
	metricType: MetricType

	@IsNotEmpty({ message: 'Current is required.' })
	@IsNumber({}, { message: 'Value must be a number.' })
	@Min(1, { message: 'Value must be at least 1.' })
	current: number

	@IsNotEmpty({ message: 'Change is required.' })
	@IsNumber({}, { message: 'Change must be a number.' })
	@Validate(ChangeInRange)
	change: number
}
