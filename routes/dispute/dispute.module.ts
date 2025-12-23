import { Module } from '@nestjs/common';
import { CreateDisputeController } from '../../controllers/dispute/CreateDisputeController';
import { GetDisputeController } from '../../controllers/dispute/GetDisputeController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { CreateDisputeService } from '../../services/dispute/CreateDisputeService';
import { GetDisputeService } from '../../services/dispute/GetDisputeService';

@Module({
    controllers: [CreateDisputeController, GetDisputeController],
    providers: [EvmarkClient, CreateDisputeService, GetDisputeService],
})
export class DisputeModule { }
