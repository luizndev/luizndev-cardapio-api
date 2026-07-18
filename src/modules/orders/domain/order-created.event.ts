export type OrderCreatedEvent = {
  eventId: string;
  orderId: string;
  deviceId: string;
  type: 'TABLE' | 'TAKEAWAY' | 'DELIVERY';
  tableNumber?: number;
  total: number;
  createdAt: string;
};

export const ORDER_CREATED_EVENT = 'order.created';
