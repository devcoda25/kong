
import { Module } from '@nestjs/common';
import { GetFeatureFlagsController } from '../../controllers/ops/GetFeatureFlagsController';
import { ToggleFeatureFlagController } from '../../controllers/ops/ToggleFeatureFlagController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { OpsService } from '../../services/ops/OpsService';

@Module({
    controllers: [
        GetFeatureFlagsController,
        ToggleFeatureFlagController
    ],
    providers: [
        EvmarkClient,
        OpsService
    ],
})
export class OpsModule { }
