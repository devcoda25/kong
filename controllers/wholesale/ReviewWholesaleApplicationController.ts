
import { Controller, Patch, Body, Param, Req } from '@nestjs/common';
import { WholesaleService } from '../../services/wholesale/WholesaleService';
import { Request } from 'express';

@Controller('wholesale/application')
export class ReviewWholesaleApplicationController {
    constructor(private readonly service: WholesaleService) { }

    @Patch(':id/review')
    async handle(@Req() req: Request, @Param('id') id: string, @Body() body: any) {
        return this.service.reviewApplication(req.headers['authorization'], id, body);
    }
}
