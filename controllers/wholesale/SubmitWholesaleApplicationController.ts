
import { Controller, Post, Body, Req } from '@nestjs/common';
import { WholesaleService } from '../../services/wholesale/WholesaleService';
import { Request } from 'express';

@Controller('wholesale/application')
export class SubmitWholesaleApplicationController {
    constructor(private readonly service: WholesaleService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.submitApplication(req.headers['authorization'], body);
    }
}
