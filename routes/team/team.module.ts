import { Module } from '@nestjs/common';
import { CreateTeamController } from '../../controllers/team/CreateTeamController';
import { GetTeamController } from '../../controllers/team/GetTeamController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { CreateTeamService } from '../../services/team/CreateTeamService';
import { GetTeamService } from '../../services/team/GetTeamService';

@Module({
    controllers: [CreateTeamController, GetTeamController],
    providers: [EvmarkClient, CreateTeamService, GetTeamService],
})
export class TeamModule { }
