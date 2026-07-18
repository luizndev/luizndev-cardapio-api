import { firstValueFrom } from 'rxjs';
import { OrderEventStreamService } from './order-event-stream.service';
import { OrderCreatedEvent } from '../domain/order-created.event';

describe('OrderEventStreamService', () => {
  it('distribui um novo pedido para os assinantes', async () => {
    const service = new OrderEventStreamService();
    const event: OrderCreatedEvent = {
      eventId: 'event-1',
      orderId: 'order-1',
      deviceId: 'device-1',
      type: 'TABLE',
      tableNumber: 4,
      total: 35,
      createdAt: new Date().toISOString(),
    };

    const receivedEvent = firstValueFrom(service.subscribe());
    service.publish(event);

    await expect(receivedEvent).resolves.toEqual(event);
  });
});
