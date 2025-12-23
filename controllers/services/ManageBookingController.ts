
import { Controller, Patch, Param, Body, Req } from '@nestjs/common';
import { BookingService } from '../../services/services/BookingService';
import { Request } from 'express';

@Controller('services/bookings')
export class ManageBookingController {
    constructor(private readonly service: BookingService) { }

    @Patch(':id')
    async handle(@Req() req: Request, @Param('id') id: string, @Body() body: any) {
        if (body.action === 'confirm') {
            return this.service.confirm(req.headers['authorization'], id, body.providerId);
        } else if (body.action === 'reject') {
            return this.service.reject(req.headers['authorization'], id, body.providerId);
        }
    }
}
