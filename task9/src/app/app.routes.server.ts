import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    // pages with a parameter (:id) can't be prerendered -> render them on the server
    path: 'product/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'edit-product/:id',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender
  }
];
