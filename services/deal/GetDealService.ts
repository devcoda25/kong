import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class GetDealService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, id: string) {
        return this.evmarkClient.get(`/internal/deal/${id}`, {
            headers: { Authorization: authorization }
        });
    }
}
