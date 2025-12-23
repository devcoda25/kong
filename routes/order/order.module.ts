import { Module } from '@nestjs/common';
import { CreateOrderController } from '../../controllers/order/CreateOrderController';
import { GetOrderController } from '../../controllers/order/GetOrderController';
import { GetOrdersController } from '../../controllers/order/GetOrdersController';
import { OrderPrintController } from '../../controllers/order/OrderPrintController';
import { EvmarkClient } from '../../providers/EvmarkClient';
import { OrderService } from '../../services/order/OrderService';
import { OrderPrintService } from '../../services/order/OrderPrintService';

import { GetOrderService } from '../../services/order/GetOrderService';

@Module({
    controllers: [CreateOrderController, GetOrderController, GetOrdersController, OrderPrintController],
    providers: [EvmarkClient, OrderService, OrderPrintService, GetOrderService],
})
export class OrderModule { }
