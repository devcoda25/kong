import { Controller, Post, Body, Req } from '@nestjs/common';
import { CreateLiveSessionService } from '../../services/livesession/CreateLiveSessionService';
import { Request } from 'express';

@Controller('live/sessions')
export class CreateLiveSessionController {
    constructor(private readonly createLiveSessionService: CreateLiveSessionService) { }

    @Post()
    async handle(@Req() req: Request, @Body() body: any) {
        return this.createLiveSessionService.execute(req.headers['authorization'], body);
    }
}
