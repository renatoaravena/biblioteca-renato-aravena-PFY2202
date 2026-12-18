describe('Biblioteca Lecturas para Todos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('entra directo a la página principal y muestra el resumen', () => {
    cy.contains('h1', 'Lecturas para Todos').should('be.visible');
    cy.contains('dt', 'Títulos en catálogo').next().should('have.text', '32');
    cy.contains('dt', 'Copias prestadas').next().should('have.text', '17');
  });

  it('lista los libros agrupados por género con un máximo de 10', () => {
    cy.get('nav').contains('Libros').click();

    cy.url().should('include', '#/libros');
    cy.get('[data-testid="genero"]').should('have.length', 5);
    cy.get('[aria-label="Novela"]').within(() => {
      cy.contains('Mostrando 10 de 12');
      cy.get('[data-testid="libro-card"]').should('have.length', 10);
    });
  });

  it('filtra los libros por género', () => {
    cy.get('nav').contains('Libros').click();

    cy.get('select').select('Poesía');
    cy.get('[data-testid="genero"]').should('have.length', 1);
    cy.get('[data-testid="libro-card"]').should('have.length', 5);
    cy.contains('Altazor').should('be.visible');

    cy.get('select').select('Todos');
    cy.get('[data-testid="genero"]').should('have.length', 5);
  });

  it('abre un género desde el inicio', () => {
    cy.contains('a', 'Infantil').click();

    cy.get('select').should('have.value', 'Infantil');
    cy.get('[data-testid="libro-card"]').should('have.length', 4);
  });

  it('muestra copias, datos del libro y usuarios que lo tienen', () => {
    cy.get('nav').contains('Libros').click();
    cy.contains('[data-testid="libro-card"]', 'Neuromante').within(() => {
      cy.contains('William Gibson');
      cy.contains('ISBN 978-956-7000-17');
      cy.contains('dt', 'Copias prestadas').next().should('have.text', '1');
      cy.contains('dt', 'Copias disponibles').next().should('have.text', '0');
      cy.contains('Benjamín Soto');
      cy.contains('Ver detalle').click();
    });

    cy.contains('h1', 'Neuromante').should('be.visible');
    cy.window().its('scrollY').should('eq', 0);
    cy.get('[data-testid="prestamo"]')
      .should('have.length', 1)
      .and('contain', 'benjamin.soto@example.com')
      .and('contain', 'Vigente');

    cy.contains('Volver a libros').click();
    cy.contains('h1', 'Libros').should('be.visible');
  });

  it('muestra los usuarios con sus préstamos y fechas', () => {
    cy.get('nav').contains('Usuarios').click();

    cy.get('[data-testid="usuario"]').should('have.length', 8);
    cy.contains('[data-testid="usuario"]', 'Felipe Araya').within(() => {
      cy.get('[data-testid="prestamo"]').should('have.length', 2);
      cy.contains('[data-testid="prestamo"]', '1984')
        .should('contain', 'George Orwell, ISBN 978-956-7000-15')
        .and('contain', 'Atrasado')
        .invoke('text')
        .should('match', /Préstamo\d{2}-\d{2}-\d{4}Devolución\d{2}-\d{2}-\d{4}/);
    });
    cy.contains('[data-testid="usuario"]', 'Hugo Salinas').contains('No registra préstamos.');
  });

  it('muestra mensajes cuando el libro o la página no existen', () => {
    cy.visit('/#/libros/999');
    cy.get('[role="alert"]').should('contain', 'El libro no existe.');

    cy.visit('/#/ruta-inexistente');
    cy.contains('h1', 'Página no encontrada').should('be.visible');
  });
});
