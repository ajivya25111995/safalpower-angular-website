import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Product = { name: string; category: string; description: string; icon: string; tone: string };

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  activeCategory = 'All';
  readonly categories = ['All', 'Laundry', 'Home & Floor', 'Kitchen', 'Speciality'];
  readonly products: Product[] = [
    { name: 'Laundry Detergent', category: 'Laundry', description: 'A dependable everyday clean for clothes, freshness and fabric care.', icon: '✳', tone: 'mint' },
    { name: 'Toilet Cleaner', category: 'Home & Floor', description: 'Targeted bathroom cleaning for a fresh, cared-for washroom.', icon: '◉', tone: 'blue' },
    { name: 'Phenyl', category: 'Home & Floor', description: 'A classic floor-cleaning essential for everyday home and workplace care.', icon: '✦', tone: 'cream' },
    { name: 'Disinfectant Floor Cleaner', category: 'Home & Floor', description: 'A fresh-feeling floor-cleaning solution for everyday surfaces.', icon: '❋', tone: 'lavender' },
    { name: 'Dishwash Liquid', category: 'Kitchen', description: 'Cuts through everyday dish grime to leave utensils clean and fresh.', icon: '◌', tone: 'yellow' },
    { name: 'Glass Cleaner', category: 'Speciality', description: 'For a clear, polished finish on glass and other suitable surfaces.', icon: '◇', tone: 'sky' },
    { name: 'Room Freshener', category: 'Speciality', description: 'A simple finishing touch to help your spaces feel welcoming.', icon: '❀', tone: 'pink' },
    { name: 'Hard Surface Cleaner', category: 'Speciality', description: 'Versatile cleaning support for a range of washable hard surfaces.', icon: '▦', tone: 'green' }
  ];

  get filteredProducts(): Product[] {
    return this.activeCategory === 'All'
      ? this.products
      : this.products.filter((product) => product.category === this.activeCategory);
  }

  setCategory(category: string): void { this.activeCategory = category; }

  whatsappLink(): string {
    return 'https://wa.me/917046328876?text=' + encodeURIComponent('Hello SafalPower, I would like to enquire about your cleaning products.');
  }
}