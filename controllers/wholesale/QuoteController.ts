
import { Controller, Post, Get, Patch, Body, Param, Query, Req } from '@nestjs/common';
import { QuoteService } from '../../services/wholesale/QuoteService';
import { Request } from 'express';

@Controller('wholesale/quotes')
export class QuoteController {
    constructor(private readonly service: QuoteService) { }

    @Post()
    async create(@Req() req: Request, @Body() body: any) {
        return this.service.create(req.headers['authorization'], body);
    }

    @Get()
    async getByUser(@Req() req: Request, @Query('userId') userId: string) {
        return this.service.getByUser(req.headers['authorization'], userId);
    }

    @Get(':id')
    async getById(@Req() req: Request, @Param('id') id: string) {
        return this.service.getById(req.headers['authorization'], id);
    }

    @Patch(':id/status')
    async updateStatus(@Req() req: Request, @Param('id') id: string, @Body('status') status: string) {
        return this.service.updateStatus(req.headers['authorization'], id, status);
    }
}
