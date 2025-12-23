import { Controller, Post, Body, Req } from '@nestjs/common';
import { CreateDealService } from '../../services/deal/CreateDealService';
import { Request } from 'express';

@Controller('deal')
export class CreateDealController {
    constructor(private readonly createDealService: CreateDealService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.createDealService.execute(req.headers['authorization'], body);
    }
}
