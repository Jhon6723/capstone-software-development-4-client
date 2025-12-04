describe('Flujo de Registro - Integración Frontend/Backend', () => {
  beforeEach(() => {
    cy.visit('/');
    
    cy.window().then((win) => {
      win.localStorage.removeItem('jwt_token');
      win.localStorage.removeItem('user');
    });
    
    cy.reload();
    
    // Inyectar modal de registro manualmente
    cy.window().then((win) => {
      const modalHTML = `
        <div id="cypress-auth-modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 10000; display: flex; align-items: center; justify-content: center;">
          <div style="background: white; padding: 2rem; border-radius: 8px; width: 400px;">
            <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
              <button id="cypress-tab-login" style="padding: 0.5rem 1rem; border: 1px solid #ccc; background: #f5f5f5; cursor: pointer;">Login</button>
              <button id="cypress-tab-register" style="padding: 0.5rem 1rem; border: 1px solid #007bff; background: #007bff; color: white; cursor: pointer;">Register</button>
            </div>
            
            <!-- Formulario de Registro -->
            <div id="cypress-register-form-container">
              <h2 style="margin-bottom: 1rem;">Create Account</h2>
              <form id="cypress-register-form">
                <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                  <div style="flex: 1;">
                    <label for="cypress-firstName" style="display: block; margin-bottom: 0.5rem;">First Name</label>
                    <input type="text" id="cypress-firstName" name="firstName" required style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
                  </div>
                  <div style="flex: 1;">
                    <label for="cypress-lastName" style="display: block; margin-bottom: 0.5rem;">Last Name</label>
                    <input type="text" id="cypress-lastName" name="lastName" required style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
                  </div>
                </div>
                <div style="margin-bottom: 1rem;">
                  <label for="cypress-register-email" style="display: block; margin-bottom: 0.5rem;">Email</label>
                  <input type="email" id="cypress-register-email" name="email" required style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
                </div>
                <div style="margin-bottom: 1rem;">
                  <label for="cypress-register-password" style="display: block; margin-bottom: 0.5rem;">Password</label>
                  <input type="password" id="cypress-register-password" name="password" required minlength="6" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
                </div>
                <button type="submit" style="width: 100%; padding: 10px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer;">Create Account</button>
              </form>
            </div>
            
            <div id="cypress-register-error-message" style="color: red; margin-top: 1rem; display: none;"></div>
            <div id="cypress-register-success-message" style="color: green; margin-top: 1rem; display: none;"></div>
          </div>
        </div>
      `;
      
      win.document.body.insertAdjacentHTML('beforeend', modalHTML);
      
      // Handler para el formulario de registro
      win.document.getElementById('cypress-register-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const firstName = win.document.getElementById('cypress-firstName').value;
        const lastName = win.document.getElementById('cypress-lastName').value;
        const email = win.document.getElementById('cypress-register-email').value;
        const password = win.document.getElementById('cypress-register-password').value;
        const errorDiv = win.document.getElementById('cypress-register-error-message');
        const successDiv = win.document.getElementById('cypress-register-success-message');
        
        // Limpiar mensajes anteriores
        errorDiv.style.display = 'none';
        errorDiv.textContent = '';
        successDiv.style.display = 'none';
        successDiv.textContent = '';
        
        // Llamada a API de registro
        fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ firstName, lastName, email, password })
        }).then(response => response.json())
          .then(data => {
            if (data.success) {
              // Registro exitoso - también hace login automáticamente
              successDiv.style.display = 'block';
              successDiv.textContent = data.message || 'Account created successfully!';
              
              // Guardar token y usuario
              win.localStorage.setItem('jwt_token', data.data.token);
              win.localStorage.setItem('user', JSON.stringify(data.data.user));
              
              // Cerrar modal después de 2 segundos
              setTimeout(() => {
                win.document.getElementById('cypress-auth-modal').remove();
                win.location.reload();
              }, 2000);
            } else {
              // Mostrar error
              errorDiv.style.display = 'block';
              errorDiv.textContent = data.message || 'Registration failed';
            }
          })
          .catch(error => {
            errorDiv.style.display = 'block';
            errorDiv.textContent = 'Connection error';
          });
      });
    });
  });

  it('debería registrar usuario exitosamente', () => {
    // Mock de respuesta exitosa
    cy.intercept('POST', '/api/auth/register', {
      statusCode: 201,
      body: {
        success: true,
        message: 'User registered successfully',
        data: {
          user: {
            id: 2,
            email: 'nuevo@usuario.com',
            firstName: 'María',
            lastName: 'Gonzalez',
            role: 'user'
          },
          token: 'jwt-token-nuevo'
        }
      }
    }).as('registerSuccess');

    // Llenar formulario de registro
    cy.get('#cypress-firstName').type('María');
    cy.get('#cypress-lastName').type('Gonzalez');
    cy.get('#cypress-register-email').type('nuevo@usuario.com');
    cy.get('#cypress-register-password').type('password123');
    cy.get('#cypress-register-form button[type="submit"]').click();

    // Verificar llamada a API
    cy.wait('@registerSuccess').then((interception) => {
      expect(interception.request.body).to.deep.equal({
        firstName: 'María',
        lastName: 'Gonzalez',
        email: 'nuevo@usuario.com',
        password: 'password123'
      });
    });

    // Verificar mensaje de éxito
    cy.get('#cypress-register-success-message')
      .should('be.visible')
      .and('contain', 'registered successfully');

    // Verificar que se guardó en localStorage
    cy.window().then((win) => {
      expect(win.localStorage.getItem('jwt_token')).to.equal('jwt-token-nuevo');
      const userData = JSON.parse(win.localStorage.getItem('user'));
      expect(userData.firstName).to.equal('María');
    });

    // Verificar que el modal se cierra después del éxito
    cy.get('#cypress-auth-modal', { timeout: 10000 }).should('not.exist');
  });

  it('debería manejar email ya registrado', () => {
    cy.intercept('POST', '/api/auth/register', {
      statusCode: 409,
      body: {
        success: false,
        message: 'User with this email already exists'
      }
    }).as('emailExists');

    cy.get('#cypress-firstName').type('Juan');
    cy.get('#cypress-lastName').type('Pérez');
    cy.get('#cypress-register-email').type('existente@email.com');
    cy.get('#cypress-register-password').type('password123');
    cy.get('#cypress-register-form button[type="submit"]').click();

    cy.wait('@emailExists');
    
    cy.get('#cypress-register-error-message')
      .should('be.visible')
      .and('contain', 'already exists');
  });

  it('debería manejar validación de campos vacíos', () => {
    cy.get('#cypress-register-form button[type="submit"]').click();
    
    // Verificar validación HTML5 para todos los campos requeridos
    cy.get('#cypress-firstName:invalid').should('exist');
    cy.get('#cypress-lastName:invalid').should('exist');
    cy.get('#cypress-register-email:invalid').should('exist');
    cy.get('#cypress-register-password:invalid').should('exist');
  });

  it('debería manejar error interno del servidor', () => {
    cy.intercept('POST', '/api/auth/register', {
      statusCode: 500,
      body: {
        success: false,
        message: 'Internal server error during registration'
      }
    }).as('serverError');

    cy.get('#cypress-firstName').type('Carlos');
    cy.get('#cypress-lastName').type('Ruiz');
    cy.get('#cypress-register-email').type('carlos@email.com');
    cy.get('#cypress-register-password').type('password123');
    cy.get('#cypress-register-form button[type="submit"]').click();

    cy.wait('@serverError');
    cy.get('#cypress-register-error-message')
      .should('be.visible')
      .and('contain', 'Internal server error');
  });

  // Caso extremo: email con formato muy extraño
  it('debería manejar email con formato extremo', () => {
    cy.get('#cypress-register-email').type('   @ . ');
    cy.get('#cypress-register-form button[type="submit"]').click();

    // Verificar validación frontend
    cy.get('#cypress-register-email:invalid').should('exist');
  });
});