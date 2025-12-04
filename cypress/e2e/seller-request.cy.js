describe('Flujo de Solicitud para ser Vendedor - Workflow Completo', () => {
  const testUser = {
    email: 'testuser@example.com',
    password: 'password123',
    firstName: 'Test',
    lastName: 'User'
  };

  const adminUser = {
    email: 'perez@example.com',
    password: 'Man1623',
    role: 'admin'
  };

  beforeEach(() => {
    // Limpiar localStorage antes de cada test
    cy.window().then((win) => {
      win.localStorage.removeItem('jwt_token');
      win.localStorage.removeItem('user');
    });
  });

  describe('Flujo Usuario - Ver Estado de Solicitud', () => {
    it('debería mostrar estado pendiente al usuario', () => {
      // Mock de usuario con solicitud pendiente
      cy.intercept('POST', '/api/auth/login', {
        statusCode: 200,
        body: {
          success: true,
          message: 'Login successful',
          data: {
            user: {
              id: 'user123',
              email: testUser.email,
              firstName: testUser.firstName,
              lastName: testUser.lastName,
              role: 'user',
              requestSeller: 'pending',
              updatedAt: new Date().toISOString()
            },
            token: 'user-token-123'
          }
        }
      }).as('pendingUserLogin');

      // Login como usuario con solicitud pendiente
      cy.visit('/');
      cy.window().then((win) => {
        win.localStorage.setItem('jwt_token', 'user-token-123');
        win.localStorage.setItem('user', JSON.stringify({
          id: 'user123',
          email: testUser.email,
          firstName: testUser.firstName,
          lastName: testUser.lastName,
          role: 'user',
          requestSeller: 'pending',
          updatedAt: new Date().toISOString()
        }));
      });

      cy.reload();

      // Navegar a la página de estado
      cy.visit('/seller-request-status');

      // Verificar que se muestra el estado correcto
      cy.contains('Request Under Review').should('be.visible');
      cy.contains('Pending Approval').should('be.visible');
      cy.contains("What's Next?").should('be.visible');
      cy.contains('review your application within 2-3 business days').should('be.visible');
    });

    it('debería redirigir si usuario no tiene solicitud pendiente', () => {
      // Mock de usuario sin solicitud
      cy.intercept('POST', '/api/auth/login', {
        statusCode: 200,
        body: {
          success: true,
          message: 'Login successful',
          data: {
            user: {
              id: 'user456',
              email: 'normal@example.com',
              firstName: 'Normal',
              lastName: 'User',
              role: 'user',
              requestSeller: 'none'
            },
            token: 'normal-token-123'
          }
        }
      }).as('normalUserLogin');

      // Login como usuario normal
      cy.visit('/');
      cy.window().then((win) => {
        win.localStorage.setItem('jwt_token', 'normal-token-123');
        win.localStorage.setItem('user', JSON.stringify({
          id: 'user456',
          email: 'normal@example.com',
          firstName: 'Normal',
          lastName: 'User',
          role: 'user',
          requestSeller: 'none'
        }));
      });

      cy.reload();

      // Intentar acceder a status page
      cy.visit('/seller-request-status');

      // Verificar redirección a become-seller
      cy.url().should('include', '/become-seller');
    });

    it('debería redirigir si usuario ya es seller', () => {
      // Mock de usuario seller
      cy.intercept('POST', '/api/auth/login', {
        statusCode: 200,
        body: {
          success: true,
          message: 'Login successful',
          data: {
            user: {
              id: 'seller123',
              email: 'seller@example.com',
              firstName: 'Seller',
              lastName: 'User',
              role: 'seller',
              requestSeller: 'approved'
            },
            token: 'seller-token-123'
          }
        }
      }).as('sellerUserLogin');

      // Login como seller
      cy.visit('/');
      cy.window().then((win) => {
        win.localStorage.setItem('jwt_token', 'seller-token-123');
        win.localStorage.setItem('user', JSON.stringify({
          id: 'seller123',
          email: 'seller@example.com',
          firstName: 'Seller',
          lastName: 'User',
          role: 'seller',
          requestSeller: 'approved'
        }));
      });

      cy.reload();

      // Intentar acceder a status page
      cy.visit('/seller-request-status');

      // Verificar redirección a dashboard
      cy.url().should('include', '/');
    });
  });

  // Caso extremo: usuario no autenticado
  it('debería redirigir al login si usuario no está autenticado', () => {
    // Limpiar localStorage
    cy.window().then((win) => {
      win.localStorage.removeItem('jwt_token');
      win.localStorage.removeItem('user');
    });

    // Intentar acceder a become-seller sin login
    cy.visit('/become-seller');

    // Verificar redirección a auth
    cy.url().should('include', '/auth');
  });
});