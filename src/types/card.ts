export interface CardItem {
  id: number; // Added ID for accurate filtering
  image: string;
  name: string;
  date: string;
  status: 'active' | 'completed';
}