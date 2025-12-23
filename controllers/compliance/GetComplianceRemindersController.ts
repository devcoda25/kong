
import { Controller, Get, Query, Req } from '@nestjs/common';
import { ComplianceService } from '../../services/compliance/ComplianceService';
import { Request } from 'express';

@Controller('compliance')
export class GetComplianceRemindersController {
    constructor(private readonly service: ComplianceService) { }

    @Get('reminders')
    async handle(@Req() req: Request, @Query('teamId') teamId: string) {
        return this.service.getReminders(req.headers['authorization'], teamId);
    }
}
