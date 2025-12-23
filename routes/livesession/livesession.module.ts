import { Module } from '@nestjs/common';
import { CreateLiveSessionController } from '../../controllers/livesession/CreateLiveSessionController';
import { GetLiveSessionController } from '../../controllers/livesession/GetLiveSessionController';
import { LiveSessionController } from '../../controllers/livesession/LiveSessionController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { CreateLiveSessionService } from '../../services/livesession/CreateLiveSessionService';
import { GetLiveSessionService } from '../../services/livesession/GetLiveSessionService';
import { LiveSessionService } from '../../services/livesession/LiveSessionService';

import { LivedealzClient } from '../../providers/LivedealzClient';

@Module({
    controllers: [CreateLiveSessionController, GetLiveSessionController, LiveSessionController],
    providers: [EvmarkClient, LivedealzClient, CreateLiveSessionService, GetLiveSessionService, LiveSessionService],
})
export class LiveSessionModule { }
