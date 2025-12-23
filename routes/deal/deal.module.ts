import { Module } from '@nestjs/common';
import { CreateDealController } from '../../controllers/deal/CreateDealController';
import { GetDealController } from '../../controllers/deal/GetDealController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { CreateDealService } from '../../services/deal/CreateDealService';
import { GetDealService } from '../../services/deal/GetDealService';

@Module({
    controllers: [CreateDealController, GetDealController],
    providers: [EvmarkClient, CreateDealService, GetDealService],
})
export class DealModule { }
