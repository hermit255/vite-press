// 注文ステータスの遷移ルール（アプリ側の実装の正本という想定）

// #region type
export type OrderStatus = 'received' | 'shipped' | 'canceled'
// #endregion type

// #region transitions
export const transitions: Record<OrderStatus, OrderStatus[]> = {
  received: ['shipped', 'canceled'],
  shipped: [],
  canceled: []
}
// #endregion transitions

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return transitions[from].includes(to)
}
