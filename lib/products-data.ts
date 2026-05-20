export interface Product {
  id: number;
  category: 'Sensors' | 'Control' | 'Actuators' | 'HMI' | 'Software';
  image: string;
}

export const products: Product[] = [
  { id: 1, category: 'Sensors', image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=800&q=80' },
  { id: 2, category: 'Sensors', image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=800&q=80' },
  { id: 3, category: 'Control', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80' },
  { id: 4, category: 'HMI', image: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?w=800&q=80' },
  { id: 5, category: 'Actuators', image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=800&q=80' },
  { id: 6, category: 'Actuators', image: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=800&q=80' },
  { id: 7, category: 'Sensors', image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=800&q=80' },
  { id: 8, category: 'Control', image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&q=80' },
  { id: 9, category: 'Sensors', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80' },
  { id: 10, category: 'Actuators', image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80' },
  { id: 11, category: 'Software', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80' },
  { id: 12, category: 'Sensors', image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80' }
];
