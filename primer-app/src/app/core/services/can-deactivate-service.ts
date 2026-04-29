import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CanDeactivateService {
  confirmExit(){
    return confirm("¿Está seguro que desea salir del registro?");
  }
}
