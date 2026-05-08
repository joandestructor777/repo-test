import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { CanLogoutService } from './services/canLogoutService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, MatIcon],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

  constructor(
    private logoutService: CanLogoutService,
    private router: Router
  ){}

  logout(){
    const confirmLogout = this.logoutService.confirmLogout();
    if(confirmLogout){
      this.logoutService.removeUser();
      this.router.navigate(['/login']);
    }
  }
}
