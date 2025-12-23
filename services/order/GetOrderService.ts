import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class GetOrderService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, id: string) {
        return this.evmarkClient.get(`/internal/order/${id}`, {
            headers: { Authorization: authorization }
        });
    }
}
