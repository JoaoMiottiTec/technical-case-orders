import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { runOrdersEtl } from './orders.etl';
import { OrdersSummary, RawOrderRow } from './orders.types';

@Injectable()
export class OrdersService {
  private readonly dataPath = path.join(__dirname, '..', 'data', 'orders.raw.json');

  getHealth() {
    return { status: 'ok' };
  }

  getRawOrders(): RawOrderRow[] {
    const content = fs.readFileSync(this.dataPath, 'utf-8');
    return JSON.parse(content) as RawOrderRow[];
  }

  getOrdersSummary(): OrdersSummary {
    const rawRows = this.getRawOrders();
    return runOrdersEtl(rawRows);
  }
}
