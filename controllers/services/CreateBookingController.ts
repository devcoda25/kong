
import { Controller, Post, Body, Req } from '@nestjs/common';
import { BookingService } from '../../services/services/BookingService';
import { Request } from 'express';

@Controller('services/bookings')
export class CreateBookingController {
    constructor(private readonly service: BookingService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.create(req.headers['authorization'], body);
    }
}
