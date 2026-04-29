import { Component } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [Sidebar, Header, Footer, RouterModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})

export class Layout {

}
