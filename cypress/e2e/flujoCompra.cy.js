// Test E2E: Login, agregar producto al carrito y hacer pedido

describe('Flujo completo: login, agregar producto al carrito y comprar', () => {
  it('Permite iniciar sesión, agregar producto al carrito, completar domicilio y confirmar compra', () => {
    // 1. Ir a la página
    cy.visit('localhost:4000/login');

    // 2. Completar el formulario de login
    cy.get('input[type=email], input[name=email], input#email').type('facundo@facundo.com');
    cy.get('input[type=password], input[name=password], input#password').type('FacundoCarusi123123');
    cy.get('button[type=submit], button.login-btn').click();

    // 3. Esperar redirección
    cy.url().should('not.include', '/login');

    // 4. Click en la primera card de producto
    cy.wait(2000);
    cy.get('.product-card.card, .card-producto, .card-product').first().should('be.visible').click();

    // 5. Click en el botón de agregar al carrito en el detalle
    cy.wait(2000);
    cy.contains(/agregar al carrito/i).scrollIntoView({ block: "center" }).click();

    // 6. Debería redirigir al carrito
    cy.url().should('include', '/checkout');

    // 7. Confirmar pedido
    cy.wait(2000);
    cy.contains(/confirmar pedido/i).scrollIntoView({ block: "center" }).click();

    // 8. Completar formulario de domicilio
    cy.get('input[name=calle], input#calle').scrollIntoView({ block: "center" }).type('calle falsa');
    cy.get('input[name=altura], input#altura').scrollIntoView({ block: "center" }).type('1234');
    cy.get('input[name=piso], input#piso').scrollIntoView({ block: "center" }).type('1');
    cy.get('input[name=departamento], input#departamento').scrollIntoView({ block: "center" }).type('1');
    cy.get('input[name=codigoPostal], input#codigoPostal').scrollIntoView({ block: "center" }).type('1714');
    cy.get('input[name=ciudad], input#ciudad').scrollIntoView({ block: "center" }).type('Ituzaingo');
    cy.get('input[name=provincia], input#provincia').scrollIntoView({ block: "center" }).type('Buenos Aires');
    cy.get('input[name=pais], input#pais').scrollIntoView({ block: "center" }).type('Argentina');

    // 9. Confirmar compra
    cy.wait(2000);
    cy.contains(/confirmar compra/i).scrollIntoView({ block: "center" }).click();
    //10. Verificar mensaje de éxito
    cy.contains(/Pedido creado exitosamente./i).should('be.visible');
  });
});
