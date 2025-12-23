import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class PayoutMethodService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async create(token: string, data: any) {
        return this.evmarkClient.post('internal/finance/payout-method', data, {
            headers: { Authorization: token }
        });
    }

    async findAllForTeam(token: string, teamId: string) {
        return this.evmarkClient.get(`internal/finance/payout-method/team/${teamId}`, {
            headers: { Authorization: token }
        });
    }

    async update(token: string, id: string, data: any) {
        return this.evmarkClient.patch(`internal/finance/payout-method/${id}`, data, {
            headers: { Authorization: token }
        });
    }

    async remove(token: string, id: string) {
        return this.evmarkClient.delete(`internal/finance/payout-method/${id}`, {
            headers: { Authorization: token }
        });
    }

    async setDefault(token: string, id: string) {
        return this.evmarkClient.patch(`internal/finance/payout-method/${id}/default`, {}, {
            headers: { Authorization: token }
        });
    }
}
