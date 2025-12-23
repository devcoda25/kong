import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class CreateDealService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, body: any) {
        return this.evmarkClient.post('/internal/deal', body, {
            headers: { Authorization: authorization }
        });
    }
}
