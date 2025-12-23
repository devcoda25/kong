
import { Controller, Get, Query, Req } from '@nestjs/common';
import { BookingService } from '../../services/services/BookingService';
import { Request } from 'express';

@Controller('services/bookings')
export class GetBookingsController {
    constructor(private readonly service: BookingService) { }

    @Get()
    async handle(@Req() req: Request, @Query('providerId') providerId?: string, @Query('clientId') clientId?: string) {
        return this.service.getBookings(req.headers['authorization'], { providerId, clientId });
    }
}
