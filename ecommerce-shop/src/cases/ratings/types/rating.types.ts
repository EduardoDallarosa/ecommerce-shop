/**
 * ProductRating interface - Single user rating for a product
 */
export interface ProductRating {
  productId: string;      // UUID do produto avaliado
  userId: string;         // UUID do usuário (customerId)
  stars: number;          // 1-5 (inteiro)
  comment: string;        // Comentário (max 500 chars, pode ser vazio)
  createdAt: string;      // ISO 8601 timestamp
}

/**
 * AggregatedRating interface - Computed average rating
 */
export interface AggregatedRating {
  productId: string;
  average: number;        // 1 decimal place (ex: 4.7)
  count: number;          // Total de avaliações
}
