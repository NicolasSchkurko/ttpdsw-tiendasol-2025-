// Test E2E: Login, agregar producto al carrito y hacer pedido

describe('Flujo completo: login, agregar producto al carrito y comprar', () => {
  it('Permite iniciar sesión, agregar producto al carrito, completar domicilio y confirmar compra', () => {
    // 1. Ir a la página de login
    cy.visit('http://localhost:4000/login');

    // 2. Completar el formulario de login
    cy.get('input[type=email], input[name=email], input#email').type('facundo@facundo.com');
    cy.get('input[type=password], input[name=password], input#password').type('FacundoCarusi123123');
    cy.get('button[type=submit], button.login-btn').click();

    // 3. Esperar redirección
    cy.url().should('not.include', '/login');

    // 4. Click en la primera card de producto
    cy.get('.product-card.card, .card-producto, .card-product').first().should('be.visible').click();

    // 5. Click en el botón de agregar al carrito en el detalle
    cy.contains(/agregar al carrito|añadir al carrito|add to cart/i).click();

    // 6. Debería redirigir al carrito
    cy.url().should('include', '/checkout');

    // 7. Confirmar pedido
    cy.contains(/confirmar pedido|finalizar compra|realizar pedido|comprar/i).click();

    // 8. Completar formulario de domicilio
    cy.get('input[name=calle], input#calle').type('calle falsa');
    cy.get('input[name=altura], input#altura').type('1234');
    cy.get('input[name=piso], input#piso').type('1');
    cy.get('input[name=departamento], input#departamento').type('1');
    cy.get('input[name=codigoPostal], input#codigoPostal').type('1714');
    cy.get('input[name=ciudad], input#ciudad').type('Ituzaingo');
    cy.get('input[name=provincia], input#provincia').type('Buenos Aires');
    cy.get('input[name=pais], input#pais').type('Argentina');

    // 9. Confirmar compra
    cy.contains(/confirmar compra|finalizar compra|realizar compra/i).click();

    // 10. Verificar mensaje de éxito visual
    cy.contains(/pedido creado exitosamente./i, { timeout: 10000 }).should('be.visible');
  });
});
