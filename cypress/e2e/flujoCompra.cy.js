// Test E2E: Login, agregar producto al carrito y hacer pedido

describe('Flujo completo: login, agregar producto al carrito y comprar', () => {
  it('Permite iniciar sesión, agregar producto al carrito, completar domicilio y confirmar compra', () => {
    // 1. Ir a la página
    cy.visit('localhost:4000/login');

    // 2. Completar el formulario de login
    cy.get('#email').type('facundo@facundo.com');
    cy.get('#password').type('FacundoCarusi123123');
    cy.get('#root button.button').click();

    // 3. Esperar redirección
    cy.url().should('not.include', '/login');

    // 4. Click en la primera card de producto, aumentar la cantidad y agregar al carrito
    cy.wait(2000);
    cy.get('.product-card.card, .card-producto, .card-product').eq(0).should('be.visible').click();
    cy.wait(2000);
    cy.get('#root button[aria-label="Aumentar cantidad"]').click();
    cy.wait(2000);
    cy.contains(/agregar al carrito/i).scrollIntoView({ block: "bottom" }).click();

    // 5. Volver a la página anterior
    cy.contains(/Atras/i).scrollIntoView({ block: "bottom" }).click();

    //6.Abrir otro producto y agregar al carrito
    cy.wait(2000);
    cy.get('.product-card.card, .card-producto, .card-product').eq(1).should('be.visible').click();
    cy.wait(2000);
    cy.contains(/agregar al carrito/i).scrollIntoView({ block: "bottom" }).click();

    //7. Ir al carrito
    cy.wait(2000);
    cy.get('a.cart-link[aria-label="Abrir carrito"]').should('be.visible').click();

    // 8. Debería redirigir al carrito
    cy.url().should('include', '/checkout');

    // 9. Confirmar pedido
    cy.wait(2000);
    cy.contains(/confirmar pedido/i).scrollIntoView({ block: "bottom" }).click();

    // 10. Completar formulario de domicilio
    cy.get('input[name=calle], input#calle').scrollIntoView({ block: "bottom" }).type('calle falsa');
    cy.get('input[name=altura], input#altura').scrollIntoView({ block: "bottom" }).type('1234');
    cy.get('input[name=piso], input#piso').scrollIntoView({ block: "bottom" }).type('1');
    cy.get('input[name=departamento], input#departamento').scrollIntoView({ block: "bottom" }).type('1');
    cy.get('input[name=codigoPostal], input#codigoPostal').scrollIntoView({ block: "bottom" }).type('1714');
    cy.get('input[name=ciudad], input#ciudad').scrollIntoView({ block: "bottom" }).type('Ituzaingo');
    cy.get('input[name=provincia], input#provincia').scrollIntoView({ block: "bottom" }).type('Buenos Aires');
    cy.get('input[name=pais], input#pais').scrollIntoView({ block: "bottom" }).type('Argentina');

    // 11. Confirmar compra
    cy.wait(2000);
    cy.contains(/confirmar compra/i).scrollIntoView({ block: "bottom" }).click();

  });
});
