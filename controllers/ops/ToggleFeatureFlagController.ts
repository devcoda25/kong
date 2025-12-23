
import { Controller, Post, Body, Req } from '@nestjs/common';
import { OpsService } from '../../services/ops/OpsService';
import { Request } from 'express';

@Controller('ops')
export class ToggleFeatureFlagController {
    constructor(private readonly service: OpsService) { }

    @Post('features/toggle')
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.toggleFeatureFlag(req.headers['authorization'], body.key, body.enabled);
    }
}
