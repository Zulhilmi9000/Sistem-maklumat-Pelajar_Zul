import { describe, it, expect } from 'vitest';

describe('Validasi asas sistem', () => {
  it('email sah mesti mengandungi @ dan domain', () => {
    const email = 'pelajar@email.com';
    expect(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)).toBe(true);
  });

  it('telefon hanya nombor dan 10 hingga 12 digit', () => {
    const telefon = '0173757207';
    expect(/^[0-9]{10,12}$/.test(telefon)).toBe(true);
  });

  it('kata laluan minimum 6 aksara', () => {
    const password = 'abc123';
    expect(password.length).toBeGreaterThanOrEqual(6);
  });
});
