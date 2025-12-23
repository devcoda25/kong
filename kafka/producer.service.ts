import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Kafka, Producer, ProducerRecord } from 'kafkajs';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class KafkaProducerService implements OnModuleInit, OnModuleDestroy {
    private kafka: Kafka;
    private producer: Producer;

    constructor() {
        this.kafka = new Kafka({
            clientId: 'kong-gateway',
            brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
            ssl: process.env.KAFKA_SSL === 'true' ? {
                rejectUnauthorized: false,
                key: fs.readFileSync(path.join(process.cwd(), '../certs/client.key'), 'utf-8'),
                cert: fs.readFileSync(path.join(process.cwd(), '../certs/client.crt'), 'utf-8'),
            } : false,
            // sasl: undefined,
        });
        this.producer = this.kafka.producer();
    }

    async onModuleInit() {
        await this.producer.connect();
    }

    async onModuleDestroy() {
        await this.producer.disconnect();
    }

    async produce(record: ProducerRecord) {
        await this.producer.send(record);
    }
}
