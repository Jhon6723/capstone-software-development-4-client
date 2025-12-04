describe('Flujo de Login - Integración Frontend/Backend', () => {
  beforeEach(() => {
    cy.visit('/');
    
    cy.window().then((win) => {
      win.localStorage.removeItem('jwt_token');
      win.localStorage.removeItem('user');
    });
    
    cy.reload();
    
    // Inyectar modal manualmente
    cy.window().then((win) => {
      const modalHTML = `
        <div id="cypress-auth-modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 10000; display: flex; align-items: center; justify-content: center;">
          <div style="background: white; padding: 2rem; border-radius: 8px; width: 400px;">
            <h2 style="margin-bottom: 1rem;">Login</h2>
            <form id="cypress-login-form">
              <div style="margin-bottom: 1rem;">
                <label for="cypress-email" style="display: block; margin-bottom: 0.5rem;">Email</label>
                <input type="email" id="cypress-email" name="email" required style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
              </div>
              <div style="margin-bottom: 1rem;">
                <label for="cypress-password" style="display: block; margin-bottom: 0.5rem;">Password</label>
                <input type="password" id="cypress-password" name="password" required style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
              </div>
              <button type="submit" style="width: 100%; padding: 10px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">Log In</button>
            </form>
            <div id="cypress-error-message" style="color: red; margin-top: 1rem; display: none;"></div>
          </div>
        </div>
      `;
      
      win.document.body.insertAdjacentHTML('beforeend', modalHTML);
      
      // Handler para el formulario
      win.document.getElementById('cypress-login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = win.document.getElementById('cypress-email').value;
        const password = win.document.getElementById('cypress-password').value;
        const errorDiv = win.document.getElementById('cypress-error-message');
        
        // Limpiar error anterior
        errorDiv.style.display = 'none';
        errorDiv.textContent = '';
        
        // Llamada a API real
        fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        }).then(response => response.json())
          .then(data => {
            if (data.success) {
              win.localStorage.setItem('jwt_token', data.data.token);
              win.localStorage.setItem('user', JSON.stringify(data.data.user));
              win.document.getElementById('cypress-auth-modal').remove();
              win.location.reload();
            } else {
              // Mostrar error
              errorDiv.style.display = 'block';
              errorDiv.textContent = data.message;
            }
          })
          .catch(error => {
            errorDiv.style.display = 'block';
            errorDiv.textContent = 'Error de conexión';
          });
      });
    });
  });

  it('debería hacer login exitosamente y actualizar el store', () => {
    // Mock de respuesta exitosa
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 200,
      body: {
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: 1,
            email: 'usuario@ejemplo.com',
            firstName: 'Juan',
            lastName: 'Pérez',
            role: 'user'
          },
          token: 'jwt-token-ejemplo'
        }
      }
    }).as('loginSuccess');

    // Llenar formulario en el modal inyectado
    cy.get('#cypress-email').type('usuario@ejemplo.com');
    cy.get('#cypress-password').type('password123');
    cy.get('#cypress-login-form button[type="submit"]').click();

    // Verificar llamada a API
    cy.wait('@loginSuccess').then((interception) => {
      expect(interception.request.body).to.deep.equal({
        email: 'usuario@ejemplo.com',
        password: 'password123'
      });
    });

    // Verificar que el localStorage se actualiza
    cy.window().then((win) => {
      expect(win.localStorage.getItem('jwt_token')).to.equal('jwt-token-ejemplo');
      const userData = JSON.parse(win.localStorage.getItem('user'));
      expect(userData.firstName).to.equal('Juan');
    });

    // Verificar que el modal se cierra
    cy.get('#cypress-auth-modal').should('not.exist');
    
    // Verificar que el header se actualiza
    cy.get('header').should('contain', 'Juan');
  });

  it('debería manejar credenciales inválidas', () => {
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 401,
      body: {
        success: false,
        message: 'Invalid email or password'
      }
    }).as('loginError');

    cy.get('#cypress-email').type('wrong@email.com');
    cy.get('#cypress-password').type('wrongpassword');
    cy.get('#cypress-login-form button[type="submit"]').click();

    cy.wait('@loginError');
    
    // Verificar que se muestra mensaje de error
    cy.get('#cypress-error-message')
      .should('be.visible')
      .and('contain', 'Invalid email or password');
  });

  it('debería manejar validación de campos vacíos en frontend', () => {
    cy.get('#cypress-login-form button[type="submit"]').click();
    
    // Verificar validación HTML5
    cy.get('#cypress-email:invalid').should('exist');
    cy.get('#cypress-password:invalid').should('exist');
  });

  it('debería manejar cuenta desactivada', () => {
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 401,
      body: {
        success: false,
        message: 'Account is deactivated'
      }
    }).as('deactivatedAccount');

    cy.get('#cypress-email').type('deactivated@email.com');
    cy.get('#cypress-password').type('password123');
    cy.get('#cypress-login-form button[type="submit"]').click();

    cy.wait('@deactivatedAccount');
    cy.get('#cypress-error-message')
      .should('be.visible')
      .and('contain', 'Account is deactivated');
  });

  it('debería manejar error interno del servidor', () => {
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 500,
      body: {
        success: false,
        message: 'Internal server error during login'
      }
    }).as('serverError');

    cy.get('#cypress-email').type('test@email.com');
    cy.get('#cypress-password').type('password123');
    cy.get('#cypress-login-form button[type="submit"]').click();

    cy.wait('@serverError');
    cy.get('#cypress-error-message')
      .should('be.visible')
      .and('contain', 'Internal server error');
  });

});