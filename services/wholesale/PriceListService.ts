
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class PriceListService {
    constructor(private readonly client: EvmarkClient) { }

    async create(auth: string, body: any) {
        return this.client.post('/wholesale/price-lists', body, {
            headers: { Authorization: auth },
        });
    }

    async getByTeam(auth: string, teamId: string) {
        return this.client.get(`/wholesale/price-lists?teamId=${teamId}`, {
            headers: { Authorization: auth },
        });
    }
}
