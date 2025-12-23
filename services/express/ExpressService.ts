
import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class ExpressService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async getEligibility(authorization: string, listingId: string) {
        return this.evmarkClient.get(`/express/eligibility?listingId=${listingId}`, {
            headers: { Authorization: authorization }
        });
    }

    async toggleStatus(authorization: string, listingId: string, enable: boolean) {
        return this.evmarkClient.post('/express/toggle', { listingId, enable }, {
            headers: { Authorization: authorization }
        });
    }
}
