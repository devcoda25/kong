
import { Controller, Get, Req } from '@nestjs/common';
import { OpsService } from '../../services/ops/OpsService';
import { Request } from 'express';

@Controller('ops')
export class GetFeatureFlagsController {
    constructor(private readonly service: OpsService) { }

    @Get('features')
    async handle(@Req() req: Request) {
        return this.service.getFeatureFlags(req.headers['authorization']);
    }
}
