import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class OrderService {
    constructor(private readonly client: EvmarkClient) { }

    async createMixedOrder(auth: string, body: any) {
        return this.client.post('/internal/orders', body, {
            headers: { Authorization: auth },
        });
    }

    async getHistory(auth: string, buyerId: string) {
        return this.client.get(`/orders?buyerId=${buyerId}`, {
            headers: { Authorization: auth },
        });
    }
}
