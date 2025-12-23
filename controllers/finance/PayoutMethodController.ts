import { Controller, Post, Get, Patch, Delete, Body, Param, Headers, UseGuards } from '@nestjs/common';
import { PayoutMethodService } from '../../services/finance/PayoutMethodService';
import { AuthGuard } from '@nestjs/passport';

@Controller('finance/payout-method')
export class PayoutMethodController {
    constructor(private readonly payoutMethodService: PayoutMethodService) { }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    async create(@Headers('authorization') token: string, @Body() body: any) {
        return this.payoutMethodService.create(token, body);
    }

    @UseGuards(AuthGuard('jwt'))
    @Get('team/:teamId')
    async findAll(@Headers('authorization') token: string, @Param('teamId') teamId: string) {
        return this.payoutMethodService.findAllForTeam(token, teamId);
    }

    @UseGuards(AuthGuard('jwt'))
    @Patch(':id')
    async update(@Headers('authorization') token: string, @Param('id') id: string, @Body() body: any) {
        return this.payoutMethodService.update(token, id, body);
    }

    @UseGuards(AuthGuard('jwt'))
    @Delete(':id')
    async remove(@Headers('authorization') token: string, @Param('id') id: string) {
        return this.payoutMethodService.remove(token, id);
    }

    @UseGuards(AuthGuard('jwt'))
    @Patch(':id/default')
    async setDefault(@Headers('authorization') token: string, @Param('id') id: string) {
        return this.payoutMethodService.setDefault(token, id);
    }
}
