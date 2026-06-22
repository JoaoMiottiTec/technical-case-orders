import { Controller, Get } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller()
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get('health')
  getHealth() {
    return this.ordersService.getHealth();
  }

  @Get('orders/raw')
  getRawOrders() {
    return this.ordersService.getRawOrders();
  }

  @Get('orders/summary')
  getOrdersSummary() {
    return this.ordersService.getOrdersSummary();
  }
}
