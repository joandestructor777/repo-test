import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { ComponentFixture } from '@angular/core/testing';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  test('El app debe renderizarse correctamente', () => {
    expect(component).toBeTruthy();
  })

  test('El app debe contener el router principal router-outlet', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const routerOutlet = compiled.querySelector('router-outlet');
    expect(routerOutlet).toBeTruthy();
  })
});
