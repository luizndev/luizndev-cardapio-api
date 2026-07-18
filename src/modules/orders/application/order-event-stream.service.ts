import { Injectable } from '@nestjs/common';
import { Observable, Subject } from 'rxjs';
import { OrderCreatedEvent } from '../domain/order-created.event';

@Injectable()
export class OrderEventStreamService {
  private readonly events$ = new Subject<OrderCreatedEvent>();

  publish(event: OrderCreatedEvent): void {
    this.events$.next(event);
  }

  subscribe(): Observable<OrderCreatedEvent> {
    return this.events$.asObservable();
  }
}
