import { Injectable } from '@nestjs/common';
import { EvmarkClient } from '../../providers/EvmarkClient';

@Injectable()
export class GetWalletService {
    constructor(private readonly evmarkClient: EvmarkClient) { }

    async execute(authorization: string) {
        return this.evmarkClient.proxy('/internal/finance/wallet/me', 'GET', undefined, authorization);
    }
}
