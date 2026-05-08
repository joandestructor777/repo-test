import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  test('El header debe contener una imagen', ()=>{
    const compiled = fixture.nativeElement as HTMLElement;
    const image = compiled.querySelector('img');
    expect(image).toBeTruthy();
  })

  test('La imagen debe contener un alt en referencia a la empresa', ()=>{
    const compiled = fixture.nativeElement as HTMLElement;
    const image = compiled.querySelector('img');
    expect(image?.alt).toContain('OpiTechnology'.toLowerCase());
  })

  test('El header debe tener un botón de navegación Home', ()=>{
    const compiled = fixture.nativeElement as HTMLElement;
    const homeButton = compiled.querySelector('button');
    expect(homeButton?.textContent).toContain('Home');
  })
});
