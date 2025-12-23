
import { Module } from '@nestjs/common';
import { CreateShippingProfileController } from '../../controllers/logistics/CreateShippingProfileController';
import { GetShippingProfilesController } from '../../controllers/logistics/GetShippingProfilesController';
import { UpdateShippingProfileController } from '../../controllers/logistics/UpdateShippingProfileController';
import { DeleteShippingProfileController } from '../../controllers/logistics/DeleteShippingProfileController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { ShippingProfileService } from '../../services/logistics/ShippingProfileService';

@Module({
    controllers: [
        CreateShippingProfileController,
        GetShippingProfilesController,
        UpdateShippingProfileController,
        DeleteShippingProfileController
    ],
    providers: [
        EvmarkClient,
        ShippingProfileService
    ],
})
export class ShippingModule { }
