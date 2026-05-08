import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class CanLogoutService {
    confirmLogout(): boolean {
        return confirm("Estás seguro que deseas cerrar sesión?");
    }

    removeUser():void{
        localStorage.removeItem('token');
    }
}