import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Inventory } from './pages/inventory/inventory';
import { Customer } from './pages/customer/customer';
import { Bill } from './pages/bill/bill';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('OnlineShop');
}
