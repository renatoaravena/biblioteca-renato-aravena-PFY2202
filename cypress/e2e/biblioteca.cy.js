describe('Biblioteca Lecturas para Todos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('entra directo a los libros y muestra el resumen', () => {
    cy.contains('h1', 'Libros y préstamos').should('be.visible');
    cy.contains('dt', 'Copias prestadas').next().should('have.text', '17');
    cy.contains('dt', 'Préstamos atrasados').next().should('have.text', '2');
    cy.contains('dt', 'Copias disponibles').next().should('have.text', '75');
  });

  it('agrupa los libros por género con un máximo de 10', () => {
    cy.get('[data-testid="grupo"]').should('have.length', 5);
    cy.get('[aria-label="Novela"]').within(() => {
      cy.contains('Mostrando 10 de 12');
      cy.get('[data-testid="libro"]').should('have.length', 10);
    });
  });

  it('filtra los libros por género', () => {
    cy.get('select').select('Poesía');
    cy.get('[data-testid="grupo"]').should('have.length', 1);
    cy.get('[data-testid="libro"]').should('have.length', 5);
    cy.contains('Altazor').should('be.visible');

    cy.get('select').select('Todos');
    cy.get('[data-testid="grupo"]').should('have.length', 5);
  });

  it('separa los libros prestados de los no prestados', () => {
    cy.get('select').select('Ciencia ficción');

    cy.contains('button', 'No prestados (3)').click();
    cy.get('[data-testid="libro"]').should('have.length', 3).and('contain', 'Sin préstamos');

    cy.contains('button', /^Prestados \(3\)/).click();
    cy.get('[data-testid="libro"]').should('have.length', 3).and('not.contain', 'Sin préstamos');
  });

  it('busca libros por título, autor o ISBN', () => {
    cy.get('input[type="search"]').type('garcia marquez');
    cy.get('[data-testid="libro"]').should('have.length', 1).and('contain', 'Cien años de soledad');

    cy.get('input[type="search"]').clear();
    cy.get('input[type="search"]').type('9789567000173');
    cy.get('[data-testid="libro"]').should('have.length', 1).and('contain', 'Neuromante');

    cy.get('input[type="search"]').clear();
    cy.get('input[type="search"]').type('libro inexistente');
    cy.contains('No se encontraron libros.').should('be.visible');
  });

  it('muestra copias, datos del libro y usuarios que lo tienen', () => {
    cy.contains('[data-testid="libro"]', 'Neuromante').within(() => {
      cy.contains('William Gibson');
      cy.contains('978-956-7000-17-3');
      cy.get('td').eq(3).should('contain', '1');
      cy.get('td').eq(4).should('contain', '0');
      cy.contains('Benjamín Soto');
      cy.contains('a', 'Neuromante').click();
    });

    cy.contains('h1', 'Neuromante').should('be.visible');
    cy.window().its('scrollY').should('eq', 0);
    cy.get('[data-testid="prestamo"]')
      .should('have.length', 1)
      .and('contain', 'benjamin.soto@gmail.com')
      .and('contain', 'Vigente');

    cy.contains('Volver a libros').click();
    cy.contains('h1', 'Libros y préstamos').should('be.visible');
  });

  it('muestra los usuarios con sus préstamos y fechas', () => {
    cy.get('nav').contains('Usuarios').click();

    cy.get('[data-testid="grupo"]').should('have.length', 8);
    cy.get('[aria-label="Felipe Araya"]').within(() => {
      cy.get('[data-testid="prestamo"]').should('have.length', 2);
      cy.contains('[data-testid="prestamo"]', '1984')
        .should('contain', 'George Orwell')
        .and('contain', '978-956-7000-15-9')
        .and('contain', 'Atrasado')
        .invoke('text')
        .should('match', /Préstamo: \d{2}-\d{2}-\d{4}Devolución: \d{2}-\d{2}-\d{4}/);
    });
    cy.get('[aria-label="Hugo Salinas"]').contains('No registra préstamos.');
  });

  it('filtra los préstamos por estado', () => {
    cy.get('nav').contains('Usuarios').click();

    cy.contains('button', 'Atrasado (2)').click();
    cy.get('[data-testid="prestamo"]').should('have.length', 2);

    cy.contains('button', 'Devuelto (3)').click();
    cy.get('[data-testid="prestamo"]').should('have.length', 3);
  });

  it('busca usuarios por nombre o por título del libro', () => {
    cy.get('nav').contains('Usuarios').click();

    cy.get('input[type="search"]').type('felipe');
    cy.get('[data-testid="grupo"]').should('have.length', 1).and('contain', 'Felipe Araya');
    cy.get('[data-testid="prestamo"]').should('have.length', 2);

    cy.get('input[type="search"]').clear();
    cy.get('input[type="search"]').type('cien anos');
    cy.get('[data-testid="grupo"]').should('have.length', 3);
    cy.get('[data-testid="prestamo"]').should('have.length', 3).each((fila) => {
      cy.wrap(fila).should('contain', 'Cien años de soledad');
    });

    cy.get('input[type="search"]').clear();
    cy.get('input[type="search"]').type('nadie');
    cy.contains('No se encontraron usuarios.').should('be.visible');
  });

  it('muestra mensajes cuando el libro o la página no existen', () => {
    cy.visit('/#/libros/999');
    cy.get('[role="alert"]').should('contain', 'El libro no existe.');

    cy.visit('/#/ruta-inexistente');
    cy.contains('h1', 'Página no encontrada').should('be.visible');
  });
});
