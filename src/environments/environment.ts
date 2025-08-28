// src/environments/environment.model.ts
export interface Environment {
  production: boolean;
  companyName: string;
  companySlogan: string;
}

export const environment = {
  production: false,
  companyName: 'Mi Empresa',
  companySlogan: 'Creciendo contigo',
  apystivenstikers: 'wfVFKd009sO3FZO7RO1sfXP5Vgnr6SnR',
  base_url: 'https://api.giphy.com/v1/gifs/trending',
};
