import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Sidebar } from './sidebar';

describe('Sidebar', () => {
  let component: Sidebar;
  let fixture: ComponentFixture<Sidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(Sidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  test('El sidebar debe contener un botón con el valor Dashboard', ()=>{
    const compiled = fixture.nativeElement as HTMLElement;
    const dashboardButton = compiled.querySelector('.sidebar-options');
    expect(dashboardButton?.textContent).toContain('Dashboard');
  })

  test('El sidebar debe contener un botón con el valor Gastos', ()=>{
    const compiled = fixture.nativeElement as HTMLElement;
    const gastosButton = compiled.querySelectorAll('.sidebar-options');
    expect(gastosButton[1].textContent).toContain('Gastos');
  })

  test('El sidebar debe contener un botón con el valor Ingresos', ()=>{
    const compiled = fixture.nativeElement as HTMLElement;
    const ingresosButton = compiled.querySelectorAll('.sidebar-options');
    expect(ingresosButton[2].textContent).toContain('Ingresos');
  })
});
