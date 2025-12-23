
import { Controller, Get, Query, Req } from '@nestjs/common';
import { SlotService } from '../../services/services/SlotService';
import { Request } from 'express';

@Controller('services/slots')
export class GetSlotsController {
    constructor(private readonly service: SlotService) { }

    @Get()
    async handle(@Req() req: Request, @Query('serviceId') serviceId: string, @Query('date') date: string) {
        return this.service.getSlots(req.headers['authorization'], serviceId, date);
    }
}
