import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class GetTransactionsService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string, teamId: string) {
        return this.evmarkClient.proxy(`/internal/finance/transactions/${teamId}`, 'GET', undefined, authorization);
    }
}
