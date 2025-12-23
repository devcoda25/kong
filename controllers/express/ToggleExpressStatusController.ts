
import { Controller, Post, Body, Req } from '@nestjs/common';
import { ExpressService } from '../../services/express/ExpressService';
import { Request } from 'express';

@Controller('express')
export class ToggleExpressStatusController {
    constructor(private readonly service: ExpressService) { }

    @Post('toggle')
    async handle(@Req() req: Request, @Body() body: any) {
        return this.service.toggleStatus(req.headers['authorization'], body.listingId, body.enable);
    }
}
