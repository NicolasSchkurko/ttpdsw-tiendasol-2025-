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
    cy.get('#root button[aria-label="Aumentar cantidad"]').click();
    cy.wait(2000);
    cy.contains(/agregar al carrito/i).scrollIntoView({ block: "center" }).click();

    // 6. Volver a la página anterior
    cy.contains(/Atras/i).scrollIntoView({ block: "center" }).click();

    //7.Abrir otro producto y agregar al carrito
    cy.wait(2000);
    cy.get('.product-card.card, .card-producto, .card-product').eq(1).should('be.visible').click();
    cy.wait(2000);
    cy.contains(/agregar al carrito/i).scrollIntoView({ block: "center" }).click();

    //8. Ir al carrito
    cy.wait(2000);
    cy.get('a.cart-link[aria-label="Abrir carrito"]').should('be.visible').click();


    // 9. Debería redirigir al carrito
    cy.url().should('include', '/checkout');

    // 10. Confirmar pedido
    cy.wait(2000);
    cy.contains(/confirmar pedido/i).scrollIntoView({ block: "center" }).click();

    // 11. Completar formulario de domicilio
    cy.get('input[name=calle], input#calle').scrollIntoView({ block: "center" }).type('calle falsa');
    cy.get('input[name=altura], input#altura').scrollIntoView({ block: "center" }).type('1234');
    cy.get('input[name=piso], input#piso').scrollIntoView({ block: "center" }).type('1');
    cy.get('input[name=departamento], input#departamento').scrollIntoView({ block: "center" }).type('1');
    cy.get('input[name=codigoPostal], input#codigoPostal').scrollIntoView({ block: "center" }).type('1714');
    cy.get('input[name=ciudad], input#ciudad').scrollIntoView({ block: "center" }).type('Ituzaingo');
    cy.get('input[name=provincia], input#provincia').scrollIntoView({ block: "center" }).type('Buenos Aires');
    cy.get('input[name=pais], input#pais').scrollIntoView({ block: "center" }).type('Argentina');

    // 12. Confirmar compra
    cy.wait(2000);
    cy.contains(/confirmar compra/i).scrollIntoView({ block: "center" }).click();

  });
});
