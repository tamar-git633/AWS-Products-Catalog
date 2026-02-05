import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreServie } from '../Services/store-servie';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,RouterLink,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}