import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class OrderPrintService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async generateInvoice(authorization: string, id: string): Promise<Buffer> {
        return this.evmarkClient.get<Buffer>(`/orders/${id}/print/invoice`, {
            headers: { Authorization: authorization },
            responseType: 'arraybuffer'
        });
    }
}
