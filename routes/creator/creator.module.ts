import { Module } from '@nestjs/common';
import { CreateCreatorController } from '../../controllers/creator/CreateCreatorController';
import { GetCreatorController } from '../../controllers/creator/GetCreatorController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { CreateCreatorService } from '../../services/creator/CreateCreatorService';
import { GetCreatorService } from '../../services/creator/GetCreatorService';

@Module({
    controllers: [CreateCreatorController, GetCreatorController],
    providers: [EvmarkClient, CreateCreatorService, GetCreatorService],
})
export class CreatorModule { }
