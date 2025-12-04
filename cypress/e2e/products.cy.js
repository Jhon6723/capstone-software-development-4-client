describe('Flujo de Búsqueda y Filtros - Integración Frontend/Backend', () => {
  beforeEach(() => {
    cy.visit('/products');
  });

  it('debería cargar y mostrar productos iniciales', () => {
    // Mock de respuesta de productos
    cy.intercept('GET', '/api/products?*', {
      statusCode: 200,
      body: {
        success: true,
        data: [
          {
            _id: '1',
            name: 'Handwoven Textile',
            price: 45.99,
            category: 'textiles',
            description: 'Beautiful handwoven textile',
            images: ['textile1.jpg'],
            stock: 10,
            isActive: true,
            createdBy: 'seller123'
          },
          {
            _id: '2', 
            name: 'Ceramic Pot',
            price: 89.50,
            category: 'ceramics',
            description: 'Traditional ceramic pot',
            images: ['pot1.jpg'],
            stock: 5,
            isActive: true,
            createdBy: 'seller456'
          }
        ],
        pagination: {
          total: 2,
          page: 1,
          limit: 24
        }
      }
    }).as('getProducts');

    // Verificar que se hizo la llamada a la API
    cy.wait('@getProducts');

    // Verificar que los productos se muestran
    cy.contains('Handwoven Textile').should('be.visible');
    cy.contains('Ceramic Pot').should('be.visible');
    cy.contains('Showing 2 of 2 products').should('be.visible');
  });

  it('debería manejar productos no encontrados', () => {
    // Mock de respuesta vacía
    cy.intercept('GET', '/api/products?*', {
      statusCode: 200,
      body: {
        success: true,
        data: [],
        pagination: {
          total: 0,
          page: 1,
          limit: 24
        }
      }
    }).as('getNoProducts');

    cy.reload();
    cy.wait('@getNoProducts');

    // Verificar estado vacío
    cy.contains('No products found matching your criteria').should('be.visible');
    cy.contains('Clear Filters').should('be.visible');
  });

  it('debería manejar error de API en búsqueda', () => {
    // Mock de error
    cy.intercept('GET', '/api/products?*', {
      statusCode: 500,
      body: {
        success: false,
        message: 'Internal server error'
      }
    }).as('getProductsError');

    cy.reload();
    cy.wait('@getProductsError');

    // Verificar manejo de error
    cy.contains('Error:').should('be.visible');
    cy.contains('Retry').should('be.visible');
  });

   // Caso extremo: producto sin imágenes
  it('debería manejar producto sin imágenes', () => {
    cy.intercept('GET', '/api/products?*', {
      statusCode: 200,
      body: {
        success: true,
        data: [
          {
            _id: '3',
            name: 'Special Item',
            price: 25.00,
            category: 'natural-fibers',
            description: 'Special handmade item',
            images: [], // Sin imágenes
            stock: 3,
            isActive: true,
            createdBy: 'seller789'
          }
        ],
        pagination: {
          total: 1,
          page: 1,
          limit: 24
        }
      }
    }).as('getProductNoImage');

    cy.reload();
    cy.wait('@getProductNoImage');

    // Verificar que el producto se muestra (debería usar imagen por defecto)
    cy.contains('Special Item').should('be.visible');
    cy.contains('View Details').first().click();
    
    // Verificar que el modal se abre correctamente
    cy.contains('Special Item').should('be.visible');
  });
});