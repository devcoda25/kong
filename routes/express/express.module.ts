
import { Module } from '@nestjs/common';
import { GetExpressEligibilityController } from '../../controllers/express/GetExpressEligibilityController';
import { ToggleExpressStatusController } from '../../controllers/express/ToggleExpressStatusController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { ExpressService } from '../../services/express/ExpressService';

@Module({
    controllers: [
        GetExpressEligibilityController,
        ToggleExpressStatusController
    ],
    providers: [
        EvmarkClient,
        ExpressService
    ],
})
export class ExpressModule { }
