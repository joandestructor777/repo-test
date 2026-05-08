import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Login } from './login';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  test('el mensaje de error debe ser un signal vacio en principio', ()=> {
      expect(component.errorMessage()).toBe('');
  })

  test('El formulario de login debe ser invalido en su inicio', () =>{
    expect(component.userForm.valid).toBeFalsy();
  })

  test('El formulario de login debe ser valido si ingresamos los campos de este', () =>{
    component.userForm.setValue({
      Nombre: 'Karen123',
      Password: '123456'
    })
    expect(component.userForm.valid).toBeTruthy();
  })
});
