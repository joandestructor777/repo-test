import { CanDeactivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { CanDeactivateService } from '../services/can-deactivate-service';

export const canDeactivateGuard: CanDeactivateFn<any> = (component) => {
  const deactivateService = inject(CanDeactivateService); 

  // Si el formulario ya fue enviado exitosamente, salir sin preguntar
  if (component.formSubmitted) {
    return true;
  }
  
  // Si el formulario tiene cambios sin guardar, preguntar al usuario
  if (component.formAddExpense?.dirty) {
    return deactivateService.confirmExit();
  }

  // Si el formulario está limpio, salir sin preguntar
  return true;
};
