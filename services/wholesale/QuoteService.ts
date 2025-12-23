
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class QuoteService {
    constructor(private readonly client: EvmarkClient) { }

    async create(auth: string, payload: any) {
        return this.client.post('/wholesale/quotes', payload, { headers: { Authorization: auth } });
    }

    async getByUser(auth: string, userId: string) {
        return this.client.get(`/wholesale/quotes?userId=${userId}`, { headers: { Authorization: auth } });
    }

    async getById(auth: string, id: string) {
        return this.client.get(`/wholesale/quotes/${id}`, { headers: { Authorization: auth } });
    }

    async updateStatus(auth: string, id: string, status: string) {
        return this.client.patch(`/wholesale/quotes/${id}/status`, { status }, { headers: { Authorization: auth } });
    }
}
