import { Controller, Get, Param, Res, Req } from '@nestjs/common';
import { OrderPrintService } from '../../services/order/OrderPrintService';
import { Request, Response } from 'express';

@Controller('orders')
export class OrderPrintController {
    constructor(private readonly orderPrintService: OrderPrintService) { }

    @Get(':id/print/invoice')
    async printInvoice(@Req() req: Request, @Param('id') id: string, @Res() res: Response) {
        try {
            const buffer = await this.orderPrintService.generateInvoice(req.headers['authorization'], id);

            res.set({
                'Content-Type': 'application/pdf',
                'Content-Disposition': `attachment; filename=invoice-${id}.pdf`,
                'Content-Length': buffer.length,
            });

            res.end(buffer);
        } catch (error) {
            res.status(500).send('Error generating invoice');
        }
    }
}
