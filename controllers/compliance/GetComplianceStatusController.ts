
import { Controller, Get, Query, Req } from '@nestjs/common';
import { ComplianceService } from '../../services/compliance/ComplianceService';
import { Request } from 'express';

@Controller('compliance')
export class GetComplianceStatusController {
    constructor(private readonly service: ComplianceService) { }

    @Get('status')
    async handle(@Req() req: Request, @Query('teamId') teamId: string) {
        return this.service.getStatus(req.headers['authorization'], teamId);
    }
}
