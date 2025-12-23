import { Controller, Get, Param, Req } from '@nestjs/common';
import { GetLiveSessionService } from '../../services/livesession/GetLiveSessionService';
import { Request } from 'express';

@Controller('livesession')
export class GetLiveSessionController {
    constructor(private readonly getLiveSessionService: GetLiveSessionService) { }

    @Get(':id')
    async handle(@Req() req: Request, @Param('id') id: string) {
        return this.getLiveSessionService.execute(req.headers['authorization'], id);
    }
}
