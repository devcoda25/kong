import { Injectable, InternalServerErrorException } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class WalletClient {
    private client: AxiosInstance;

    constructor() {
        const baseURL = process.env.WALLET_SERVICE_URL || 'http://localhost:3003'; // Default placeholder
        this.client = axios.create({
            baseURL,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    async getWallet(token: string) {
        try {
            const response = await this.client.get('/wallet', {
                headers: { Authorization: token }
            });
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    async getTransactions(token: string) {
        try {
            const response = await this.client.get('/transactions', {
                headers: { Authorization: token }
            });
            return response.data;
        } catch (error) {
            this.handleError(error);
        }
    }

    private handleError(error: any) {
        if (error.response) {
            throw error.response.data || new InternalServerErrorException('Wallet Service Error');
        }
        throw new InternalServerErrorException('Wallet Service Connection Failed');
    }
}
