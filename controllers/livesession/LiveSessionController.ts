
import { Controller, Get, Param, Query, Req, Post, Body } from '@nestjs/common';
import { LiveSessionService } from '../../services/livesession/LiveSessionService';
import { Request } from 'express';

@Controller('live/sessions')
export class LiveSessionController {
    constructor(private readonly service: LiveSessionService) { }

    @Get('upcoming')
    async getUpcoming(@Req() req: Request, @Query('limit') limit: string) {
        return this.service.getUpcoming(req.headers['authorization'], limit ? parseInt(limit) : 10);
    }

    @Get('active')
    async getActive(@Req() req: Request) {
        return this.service.getActive(req.headers['authorization']);
    }

    @Get(':id')
    async getById(@Req() req: Request, @Param('id') id: string) {
        return this.service.getById(req.headers['authorization'], id);
    }

    @Post(':id/rsvp')
    async rsvp(@Req() req: Request, @Param('id') id: string, @Body() body: any) {
        return this.service.rsvp(req.headers['authorization'], id, body);
    }

    @Post(':id/question')
    async askQuestion(@Req() req: Request, @Param('id') id: string, @Body() body: any) {
        return this.service.askQuestion(req.headers['authorization'], id, body);
    }

    @Post(':id/start')
    async start(@Req() req: Request, @Param('id') id: string) {
        return this.service.start(req.headers['authorization'], id);
    }

    @Post(':id/end')
    async end(@Req() req: Request, @Param('id') id: string) {
        return this.service.end(req.headers['authorization'], id);
    }
}
