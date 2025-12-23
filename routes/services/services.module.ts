
import { Module } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { BookingService } from '../../services/services/BookingService';
import { SlotService } from '../../services/services/SlotService';
import { CreateBookingController } from '../../controllers/services/CreateBookingController';
import { ManageBookingController } from '../../controllers/services/ManageBookingController';
import { GetBookingsController } from '../../controllers/services/GetBookingsController';
import { GetSlotsController } from '../../controllers/services/GetSlotsController';

@Module({
    controllers: [
        CreateBookingController,
        ManageBookingController,
        GetBookingsController,
        GetSlotsController
    ],
    providers: [
        EvmarkClient,
        BookingService,
        SlotService
    ],
})
export class ServicesModule { }
