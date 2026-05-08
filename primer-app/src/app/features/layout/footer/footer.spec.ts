import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Footer } from './footer';

describe('Footer', () => {
  let component: Footer;
  let fixture: ComponentFixture<Footer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
    }).compileComponents();

    fixture = TestBed.createComponent(Footer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  test('El footer debe contener el texto Privacidad en su interiror', ()=>{
    const compiled = fixture.nativeElement as HTMLElement;  
    const privacityText = compiled.querySelectorAll('.footer-data');
    expect(privacityText[1].textContent).toContain('Privacidad');
  })

  test('El footer debe contener el texto OpiTechnology en su interior', ()=>{
    const compiled = fixture.nativeElement as HTMLElement;  
    const privacityText = compiled.querySelectorAll('.footer-data');
    expect(privacityText[2].textContent).toContain('OpiTechnology');
  })

  test('El footer debe contener el número de telefono de Opi en su interior', ()=>{
    const compiled = fixture.nativeElement as HTMLElement;  
    const privacityText = compiled.querySelectorAll('.footer-data');
    expect(privacityText[3].textContent).toContain('123 456 789');
  })
});
