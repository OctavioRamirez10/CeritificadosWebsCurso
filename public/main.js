// --- Funcionalidad básica para el formulario de contacto (solo si existe) ---
// Este código será reemplazado por la versión más completa más abajo

// Login/registro manejados más abajo con llamadas al API (evitar lógica simulada)

// Logout manejado en DOMContentLoaded usando sessionStorage

// --- EXÁMENES DISPONIBLES (HTML, CSS, JS, Redes, SO) ---
const exams = [
    {
        id: 'html',
        nombre: 'HTML Básico',
        descripcion: 'Evalúa tus conocimientos sobre HTML y estructura web.',
        preguntas: 10,
        tiempo: 180,
        dificultad: 'Fácil',
        icono: 'fab fa-html5',
        color: '#e34f26'
    },
    {
        id: 'css',
        nombre: 'CSS Básico',
        descripcion: 'Conceptos básicos de estilos y selectores CSS.',
        preguntas: 10,
        tiempo: 180,
        dificultad: 'Fácil',
        icono: 'fab fa-css3-alt',
        color: '#1572b6'
    },
    {
        id: 'js',
        nombre: 'JavaScript Básico',
        descripcion: 'Fundamentos de programación en JavaScript.',
        preguntas: 10,
        tiempo: 240,
        dificultad: 'Fácil',
        icono: 'fab fa-js',
        color: '#f7df1e'
    },
    {
        id: 'redes',
        nombre: 'Redes',
        descripcion: 'Conceptos básicos de redes y protocolos.',
        preguntas: 10,
        tiempo: 300,
        dificultad: 'Media',
        icono: 'fas fa-network-wired',
        color: '#4f8ef7'
    },
    {
        id: 'so',
        nombre: 'Sistemas Operativos',
        descripcion: 'Preguntas sobre sistemas operativos y comandos.',
        preguntas: 10,
        tiempo: 300,
        dificultad: 'Media',
        icono: 'fab fa-linux',
        color: '#34d399'
    }
];

// Nota: la carga de exámenes y control de acceso se realiza en la sección que
// comprueba `window.location.pathname.endsWith('exams.html')` más abajo, usando
// la sesión del usuario proporcionada por el backend.

// --- PREGUNTAS DE EXAMEN Y LÓGICA DE RENDICIÓN ---
const examQuestions = {
    html: [
        { q: '¿Qué significa HTML?', o: ['HyperText Markup Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'], a: 0 },
        { q: '¿Cuál es la etiqueta correcta para un salto de línea en HTML?', o: ['&lt;br&gt;', '&lt;lb&gt;', '&lt;break&gt;'], a: 0 },
        { q: '¿Qué atributo se usa para especificar un enlace?', o: ['src', 'href', 'link'], a: 1 },
        { q: '¿Cuál es la etiqueta principal que engloba todo el documento HTML?', o: ['&lt;main&gt;', '&lt;body&gt;', '&lt;html&gt;'], a: 2 },
        { q: '¿Qué extensión puede tener un archivo HTML?', o: ['.htm', '.html', 'Ambas'], a: 2 },
        { q: '¿Cuál es el encabezado más grande en HTML?', o: ['&lt;h1&gt;', '&lt;h6&gt;', '&lt;header&gt;'], a: 0 },
        { q: '¿Cuál es la etiqueta correcta para crear una lista ordenada?', o: ['&lt;ul&gt;', '&lt;ol&gt;', '&lt;list&gt;'], a: 1 },
        { q: '¿Qué etiqueta se usa para insertar una imagen?', o: ['&lt;img&gt;', '&lt;image&gt;', '&lt;pic&gt;'], a: 0 },
        { q: '¿Cuál es la forma correcta de agregar un comentario en HTML?', o: ['// comentario //', '&lt;!-- comentario --&gt;', '/* comentario */'], a: 1 },
        { q: '¿Qué atributo de la etiqueta img especifica un texto alternativo?', o: ['title', 'alt', 'src'], a: 1 }
    ],
    css: [
        { q: '¿Qué significa CSS?', o: ['Cascading Style Sheets', 'Creative Style System', 'Computer Style Syntax'], a: 0 },
        { q: '¿Cómo se selecciona una clase en CSS?', o: ['#clase', '.clase', 'clase'], a: 1 },
        { q: '¿Cuál es la propiedad para cambiar el color de fondo?', o: ['background-color', 'color', 'bgcolor'], a: 0 },
        { q: '¿Qué unidad es relativa al tamaño de fuente?', o: ['px', 'em', '%'], a: 1 },
        {
            q: '¿Cómo se comenta en CSS?', o: [
                '<span class="code-option">/* comentario */</span>',
                '<span class="code-option">// comentario</span>',
                '<span class="code-option">&lt;!-- comentario --&gt;</span>'
            ], a: 0
        },
        { q: '¿Qué propiedad controla el espacio interno de un elemento?', o: ['margin', 'padding', 'spacing'], a: 1 },
        { q: '¿Cuál es el valor por defecto de la propiedad position?', o: ['relative', 'absolute', 'static'], a: 2 },
        { q: '¿Qué propiedad cambia el color del texto?', o: ['text-color', 'color', 'font-color'], a: 1 },
        { q: '¿Cómo se selecciona un elemento con id "header"?', o: ['.header', 'header', '#header'], a: 2 },
        { q: '¿Qué propiedad se utiliza para cambiar la tipografía?', o: ['font-weight', 'font-style', 'font-family'], a: 2 }
    ],
    js: [
        { q: '¿Qué tipo de lenguaje es JavaScript?', o: ['Compilado', 'Interpretado', 'Ambos'], a: 1 },
        { q: '¿Cómo se declara una variable?', o: ['var x;', 'int x;', 'let x = 0;'], a: 0 },
        { q: '¿Qué método muestra un mensaje en pantalla?', o: ['alert()', 'print()', 'show()'], a: 0 },
        { q: '¿Cuál NO es un tipo de dato en JS?', o: ['string', 'float', 'boolean'], a: 1 },
        {
            q: '¿Cómo se escribe un comentario de una línea?', o: [
                '<span class="code-option">// comentario</span>',
                '<span class="code-option">/* comentario */</span>',
                '<span class="code-option">&lt;!-- comentario --&gt;</span>'
            ], a: 0
        },
        { q: '¿Qué operador se usa para asignar un valor?', o: ['=', '==', '==='], a: 0 },
        { q: '¿Qué método añade un elemento al final de un array?', o: ['pop()', 'push()', 'add()'], a: 1 },
        { q: '¿Cuál es la forma correcta de crear una función?', o: ['function miFuncion()', 'create miFuncion()', 'def miFuncion()'], a: 0 },
        { q: '¿Cómo se llama al evento cuando el usuario hace clic?', o: ['onchange', 'onmouseclick', 'onclick'], a: 2 },
        { q: '¿Qué operador compara valor y tipo (estrictamente igual)?', o: ['==', '=', '==='], a: 2 }
    ],
    redes: [
        { q: '¿Qué es una dirección IP?', o: ['Un identificador de red', 'Un protocolo', 'Un tipo de cable'], a: 0 },
        { q: '¿Qué puerto usa HTTP?', o: ['21', '80', '443'], a: 1 },
        { q: '¿Qué significa LAN?', o: ['Large Area Network', 'Local Area Network', 'Light Area Network'], a: 1 },
        { q: '¿Qué dispositivo conecta redes diferentes?', o: ['Switch', 'Router', 'Hub'], a: 1 },
        { q: '¿Qué protocolo asigna IP automáticamente?', o: ['DNS', 'DHCP', 'FTP'], a: 1 },
        { q: '¿Qué significa TCP?', o: ['Transmission Control Protocol', 'Transfer Connection Protocol', 'Technical Control Port'], a: 0 },
        { q: '¿Cuál es la máscara de red por defecto de una clase C?', o: ['255.0.0.0', '255.255.0.0', '255.255.255.0'], a: 2 },
        { q: '¿Qué protocolo se utiliza para enviar correo electrónico?', o: ['SMTP', 'FTP', 'HTTP'], a: 0 },
        { q: '¿Qué significa WAN?', o: ['Wireless Area Network', 'Wide Area Network', 'Web Area Network'], a: 1 },
        { q: '¿Qué comando comprueba la conectividad con otro equipo?', o: ['ipconfig', 'ping', 'traceroute'], a: 1 }
    ],
    so: [
        { q: '¿Qué es un sistema operativo?', o: ['Un programa de aplicación', 'Un software de sistema', 'Un hardware'], a: 1 },
        { q: '¿Cuál NO es un sistema operativo?', o: ['Linux', 'Windows', 'HTML'], a: 2 },
        { q: '¿Qué comando muestra archivos en Linux?', o: ['ls', 'cd', 'pwd'], a: 0 },
        { q: '¿Qué es un proceso?', o: ['Un programa en ejecución', 'Un archivo', 'Un usuario'], a: 0 },
        { q: '¿Qué sistema operativo es de código abierto?', o: ['Windows', 'Linux', 'macOS'], a: 1 },
        { q: '¿Qué comando crea un directorio en Linux?', o: ['mkdir', 'newdir', 'touch'], a: 0 },
        { q: '¿Qué es el Kernel?', o: ['La interfaz de usuario', 'El núcleo del sistema operativo', 'Un editor de texto'], a: 1 },
        { q: '¿Qué es la memoria virtual?', o: ['La memoria de la tarjeta de video', 'Uso del disco duro como extensión de la RAM', 'La memoria caché del CPU'], a: 1 },
        { q: '¿Cuál es un sistema de archivos típico de Windows?', o: ['ext4', 'APFS', 'NTFS'], a: 2 },
        { q: '¿Qué atajo fuerza el cierre de un proceso en la terminal?', o: ['Ctrl + C', 'Alt + F4', 'Ctrl + Z'], a: 0 }
    ]
};

// Configuración de la API
const API_URL = 'http://localhost:3000/api';

// Utilidades globales
window.utils = {
    async fetchAPI(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_URL}/${endpoint}`, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                }
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Error en la petición');
            return data;
        } catch (error) {
            console.error('Error API:', error);
            throw error;
        }
    },

    getUsuarioActual() {
        return {
            id: sessionStorage.getItem('userId'),
            username: sessionStorage.getItem('username')
        };
    },

    setUsuarioActual(id, username) {
        sessionStorage.setItem('userId', id);
        sessionStorage.setItem('username', username);
    },

    cerrarSesion() {
        Swal.fire({
            title: '¿Cerrar sesión?',
            text: "Tendrás que volver a ingresar tus credenciales.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ff6b35',
            cancelButtonColor: '#003366',
            confirmButtonText: 'Sí, salir',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                sessionStorage.clear(); // Limpiar todo por seguridad
                window.location.href = 'index.html';
            }
        });
    },

    mostrarMensaje(elemento, mensaje, tipo = 'error') {
        if (elemento) {
            elemento.textContent = mensaje;
            elemento.className = `mensaje-${tipo}`;
            elemento.style.display = 'block';
        }
    }
};

const utils = window.utils; // Mantener compatibilidad interna

// Gestión de autenticación
const auth = {
    async iniciarSesion(username, password) {
        try {
            const data = await utils.fetchAPI('login', {
                method: 'POST',
                body: JSON.stringify({ username, password })
            });
            utils.setUsuarioActual(data.id, data.username);
            this.actualizarUI();
            return true;
        } catch (error) {
            throw new Error(error.message || 'Credenciales inválidas');
        }
    },

    async registrar(username, password, email) {
        try {
            const data = await utils.fetchAPI('registro', {
                method: 'POST',
                body: JSON.stringify({ username, password, email })
            });
            utils.setUsuarioActual(data.id, username);
            this.actualizarUI();
            return true;
        } catch (error) {
            throw new Error(error.message || 'Error en el registro');
        }
    },

    actualizarUI() {
        const authNavItem = document.getElementById('auth-nav-item');
        if (!authNavItem) return;

        const usuario = utils.getUsuarioActual();
        
        if (usuario.id) {
            authNavItem.innerHTML = `
                <div class="user-nav">
                    <a href="dashboard.html" class="btn-dashboard"><i class="fas fa-th-large"></i> Dashboard</a>
                    <button onclick="utils.cerrarSesion()" class="btn-logout-icon" title="Cerrar Sesión"><i class="fas fa-sign-out-alt"></i></button>
                </div>
            `;
        } else {
            authNavItem.innerHTML = `
                <div class="auth-buttons">
                    <button class="btn-login" onclick="showLoginModal()">Iniciar sesión</button>
                    <button class="btn-register" onclick="showRegisterModal()">Registrarse</button>
                </div>
            `;
        }
    }
};

// Gestión de exámenes
const examenes = {
    async guardarResultado(examenId, puntuacion) {
        const usuario = utils.getUsuarioActual();
        return utils.fetchAPI('examenes', {
            method: 'POST',
            body: JSON.stringify({
                usuario_id: usuario.id,
                examen_id: examenId,
                puntuacion
            })
        });
    },

    async crearCertificado(usuarioId, examenId) {
        return utils.fetchAPI('certificados', {
            method: 'POST',
            body: JSON.stringify({
                usuario_id: usuarioId,
                examen_id: examenId
            })
        });
    },

    async obtenerHistorial() {
        const usuario = utils.getUsuarioActual();
        return utils.fetchAPI(`examenes/${usuario.id}`);
    }
};

// Manejadores de eventos para formularios
document.addEventListener('DOMContentLoaded', () => {
    // Formulario de contacto: enviar a /api/contact
    const contactoForm = document.getElementById('contacto-form');
    if (contactoForm) {
        contactoForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const statusEl = document.getElementById('contact-status');
            const submitBtn = document.getElementById('contact-submit');
            
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            
            // Validación básica
            if (!name || !email || !subject || !message) {
                statusEl.textContent = 'Por favor completa todos los campos obligatorios.';
                statusEl.className = 'status-message status-error';
                return;
            }
            
            // Deshabilitar botón durante el envío
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';
            
            try {
                const response = await fetch(`${API_URL}/contact`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, subject, message })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    Swal.fire({
                        icon: 'success',
                        title: '¡Mensaje Enviado!',
                        text: 'Te responderemos a la brevedad. ¡Gracias por contactarnos!',
                        confirmButtonColor: '#ff6b35',
                        timer: 3000,
                        timerProgressBar: true
                    });
                    contactoForm.reset();
                } else {
                    throw new Error(data.error || 'Error al enviar mensaje');
                }
            } catch (error) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: error.message || 'No se pudo enviar el mensaje. Intenta nuevamente.',
                    confirmButtonColor: '#ff6b35'
                });
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Enviar Mensaje';
            }
        });
    } else {
    }

    // Función para inicializar el formulario de login cuando se abra el modal
    function initializeLoginForm() {
        const loginForm = document.getElementById('login-form');
        if (loginForm && !loginForm.hasAttribute('data-initialized')) {
            loginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const username = document.getElementById('login-username').value.trim();
                const password = document.getElementById('login-password').value;
                const msgElement = document.getElementById('login-msg');
                const submitBtn = loginForm.querySelector('button[type="submit"]');
                
                // --- VALIDACIÓN ESTRICTA DE SEGURIDAD ---
                // Evitar scripts o caracteres extraños en login para mitigar inyección básica
                const loginRegex = /^[a-zA-Z0-9_@.\-\s]+$/;
                
                if (!username || !password) {
                    utils.mostrarMensaje(msgElement, 'Por favor completa todos los campos');
                    return;
                }
                
                if (!loginRegex.test(username)) {
                    utils.mostrarMensaje(msgElement, 'El nombre de usuario contiene caracteres no permitidos.');
                    return;
                }

                // Limpiar errores previos
                if (msgElement) {
                    msgElement.style.display = 'none';
                    msgElement.textContent = '';
                }

                // Mostrar carga
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Entrando...';
                
                try {
                    await auth.iniciarSesion(username, password);
                    
                    Swal.fire({
                        title: `¡Bienvenido, ${username}!`,
                        text: 'Iniciando sesión en tu panel...',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false,
                        timerProgressBar: true,
                        didOpen: () => {
                            Swal.showLoading();
                        },
                        willClose: () => {
                            window.location.href = 'dashboard.html';
                        }
                    });
                } catch (error) {
                    // Mostrar error en el formulario
                    if (msgElement) {
                        msgElement.textContent = error.message;
                        msgElement.style.display = 'block';
                    }

                    Swal.fire({
                        icon: 'error',
                        title: 'Error de Acceso',
                        text: error.message,
                        confirmButtonColor: '#ff6b35'
                    });
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Iniciar sesión';
                }
            });
            loginForm.setAttribute('data-initialized', 'true');
        }
    }

    function initializeRegisterForm() {
        const registerForm = document.getElementById('register-form');
        if (registerForm && !registerForm.hasAttribute('data-initialized')) {
            registerForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const username = document.getElementById('register-username').value.trim();
                const email = document.getElementById('register-email').value.trim();
                const password = document.getElementById('register-password').value;
                const msgElement = document.getElementById('register-msg');
                const submitBtn = registerForm.querySelector('button[type="submit"]');
                
                // --- VALIDACIÓN ESTRICTA DE SEGURIDAD ---
                // Sanitizar username (solo alfanumérico)
                const usernameRegex = /^[a-zA-Z0-9_]{4,20}$/;
                if (!usernameRegex.test(username)) {
                    utils.mostrarMensaje(msgElement, 'El usuario debe tener entre 4 y 20 caracteres alfanuméricos.');
                    return;
                }
                
                // Regex estricto para email
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    utils.mostrarMensaje(msgElement, 'Por favor, ingresa un correo electrónico válido.');
                    return;
                }
                
                // Regex estricto para contraseña (mínimo 6 caracteres, al menos una letra y un número)
                if (password.length < 6 || !/\d/.test(password) || !/[a-zA-Z]/.test(password)) {
                    utils.mostrarMensaje(msgElement, 'La contraseña debe tener al menos 6 caracteres, incluyendo una letra y un número.');
                    return;
                }

                // Limpiar errores previos
                if (msgElement) {
                    msgElement.style.display = 'none';
                    msgElement.textContent = '';
                }

                // Mostrar carga
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creando cuenta...';
                
                try {
                    await auth.registrar(username, password, email);
                    
                    Swal.fire({
                        title: '¡Cuenta Creada!',
                        text: 'Bienvenido a CertiWebs. Estamos preparando tu dashboard...',
                        icon: 'success',
                        timer: 2000,
                        showConfirmButton: false,
                        timerProgressBar: true,
                        didOpen: () => {
                            Swal.showLoading();
                        },
                        willClose: () => {
                            window.location.href = 'dashboard.html';
                        }
                    });
                } catch (error) {
                    // Mostrar error en el formulario
                    if (msgElement) {
                        msgElement.textContent = error.message;
                        msgElement.style.display = 'block';
                    }

                    // Mostrar alerta (ahora saldrá al frente)
                    Swal.fire({
                        icon: 'error',
                        title: 'Error en el Registro',
                        text: error.message,
                        confirmButtonColor: '#ff6b35'
                    });
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Registrarse';
                }
            });
            registerForm.setAttribute('data-initialized', 'true');
        }
    }

    // Inicializar UI de autenticación
    auth.actualizarUI();
    initializeLoginForm();
    initializeRegisterForm();

    // Botón de logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            utils.cerrarSesion();
        });
    }
});

// Inicialización de la página de exámenes
document.addEventListener('DOMContentLoaded', function() {
    
    if (window.location.pathname.endsWith('exams.html')) {
        
        // Verificar autenticación
        const usuario = utils.getUsuarioActual();
        
        if (!usuario.id) {
            window.location.href = 'index.html';
            return;
        }

        // Mostrar nombre de usuario y mensaje de bienvenida
        const usernameDisplay = document.getElementById('username-display');
        if (usernameDisplay) {
            usernameDisplay.innerHTML = `<i class="fas fa-user-circle"></i> ${usuario.username}`;
        }

        // Actualizar mensaje de bienvenida en la página de exámenes
        const welcomePageMessage = document.getElementById('welcome-message');
        if (welcomePageMessage) {
            welcomePageMessage.innerHTML = `¡Hola <strong>${usuario.username}</strong>! 🎯<br>Selecciona una certificación para evaluar tus conocimientos técnicos`;
        }

        // Mostrar mensaje de bienvenida mejorado
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'welcome-message';
        welcomeMessage.innerHTML = `
            <div style="display: flex; align-items: center; gap: 1rem;">
                <div style="font-size: 2rem;">👋</div>
                <div>
                    <h4 style="margin: 0; color: #28a745;">¡Bienvenido/a de vuelta!</h4>
                    <p style="margin: 0; opacity: 0.9;">Hola <strong>${usuario.username}</strong>, ¿qué examen tomarás hoy?</p>
                </div>
            </div>
        `;
        welcomeMessage.style.cssText = `
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            text-align: center;
            font-weight: 600;
            margin-bottom: 2rem;
            box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
            animation: slideDown 0.5s ease-out;
        `;
        
        // Insertar mensaje antes del container
        const mainContainer = document.querySelector('.container');
        if (mainContainer) {
            mainContainer.parentNode.insertBefore(welcomeMessage, mainContainer);
            
            // Ocultar mensaje después de 3 segundos
            setTimeout(() => {
                welcomeMessage.style.animation = 'slideUp 0.5s ease-out';
                setTimeout(() => {
                    welcomeMessage.remove();
                }, 500);
            }, 3000);
        }

        // Configurar logout
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function() {
                utils.cerrarSesion();
            });
        }

        // Cargar exámenes de forma síncrona y directa
        const examsContainer = document.querySelector('.exams-list');
        
        if (examsContainer) {
            examsContainer.className = 'exams-grid';
            examsContainer.innerHTML = ''; // Limpiar contenido
            
            
            exams.forEach((exam, index) => {
                
                const minutos = Math.ceil(exam.tiempo / 60);
                const iconoColor = exam.color || 'var(--primary)';
                const icono = exam.icono || 'fas fa-file-alt';
                const diffColor = exam.dificultad === 'Fácil' ? 'var(--accent-success)' : 'var(--accent-warning)';
                
                const div = document.createElement('div');
                div.className = 'exam-card';
                div.innerHTML = `
                    <div style="display:flex; align-items:center; gap:12px; margin-bottom:1rem;">
                        <div style="width:48px;height:48px;border-radius:12px;background:${iconoColor}22;display:flex;align-items:center;justify-content:center;font-size:1.6rem;color:${iconoColor};">
                            <i class="${icono}"></i>
                        </div>
                        <div>
                            <h3 style="margin:0;">${exam.nombre}</h3>
                            <span style="font-size:0.75rem;font-weight:700;color:${diffColor};text-transform:uppercase;letter-spacing:1px;">${exam.dificultad}</span>
                        </div>
                    </div>
                    <p>${exam.descripcion}</p>
                    <div class="exam-details">
                        <div class="exam-detail">
                            <span>${exam.preguntas}</span>
                            <small>Preguntas</small>
                        </div>
                        <div class="exam-detail">
                            <span>${minutos} min</span>
                            <small>Tiempo</small>
                        </div>
                        <div class="exam-detail">
                            <span>${exam.dificultad}</span>
                            <small>Nivel</small>
                        </div>
                    </div>
                    <button class="btn-exam" onclick="window.location.href='exam.html?exam=${exam.id}'"><i class="fas fa-play-circle"></i> Comenzar Examen</button>
                `;
                examsContainer.appendChild(div);
            });
            
        } else {
            console.error('No se encontró el container .exams-list');
        }
    }
});

// Manejo del examen
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.endsWith('exam.html')) {
        
        const usuario = utils.getUsuarioActual();
        
        if (!usuario.id) {
            window.location.href = 'index.html';
            return;
        }

        // Mostrar nombre de usuario
        const usernameDisplay = document.getElementById('username-display');
        if (usernameDisplay) {
            usernameDisplay.innerHTML = `<i class="fas fa-user-circle"></i> ${usuario.username}`;
        }

        const params = new URLSearchParams(window.location.search);
        const examId = params.get('exam');
        
        const examData = exams.find(exam => exam.id === examId);
        
        if (!examData) {
            console.error('Examen no encontrado:', examId);
            document.getElementById('loading').style.display = 'none';
            document.getElementById('error').style.display = 'block';
            document.getElementById('error').textContent = 'Examen no encontrado';
            return;
        }

        // Verificar que existan preguntas
        const questions = examQuestions[examId];
        if (!questions || questions.length === 0) {
            console.error('No hay preguntas para el examen:', examId);
            document.getElementById('loading').style.display = 'none';
            document.getElementById('error').style.display = 'block';
            document.getElementById('error').textContent = 'No hay preguntas disponibles para este examen';
            return;
        }

        // Configurar examen
        const examTitleEl = document.getElementById('exam-title');
        const examDescEl = document.getElementById('exam-description');
        const examTitleNavEl = document.getElementById('exam-title-nav');
        if (examTitleEl) examTitleEl.textContent = examData.nombre;
        if (examDescEl) examDescEl.textContent = examData.descripcion;
        if (examTitleNavEl) examTitleNavEl.textContent = '— ' + examData.nombre;
        
        let currentQuestion = 0;
        let answers = {};
        let timeLeft = examData.tiempo;
        let timerInterval;


        // Iniciar temporizador
        function startTimer() {
            // Soporta tanto #timer (texto directo) como #timer-display (span interno)
            function setTimerText(text) {
                const spanEl = document.getElementById('timer-display');
                const timerEl = document.getElementById('timer');
                if (spanEl) {
                    spanEl.textContent = text;
                } else if (timerEl) {
                    timerEl.textContent = text;
                }
            }
            function setTimerWarning() {
                const timerEl = document.getElementById('timer');
                if (timerEl) timerEl.classList.add('warning');
            }

            const minutes0 = Math.floor(timeLeft / 60);
            const seconds0 = timeLeft % 60;
            setTimerText(`${minutes0.toString().padStart(2,'0')}:${seconds0.toString().padStart(2,'0')}`);

            timerInterval = setInterval(() => {
                timeLeft--;
                const minutes = Math.floor(timeLeft / 60);
                const seconds = timeLeft % 60;
                setTimerText(`${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`);

                if (timeLeft <= 30) setTimerWarning();

                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    submitExam();
                }
            }, 1000);
        }

        // Mostrar pregunta actual
        function showQuestion() {
            const question = questions[currentQuestion];
            const container = document.getElementById('exam-content');
            const navigation = document.getElementById('navigation');
            const examHeader = document.getElementById('exam-header-wrapper');
            const loadingEl = document.getElementById('loading');

            container.innerHTML = `
                <div class="question-card">
                    <div class="question-number">Pregunta ${currentQuestion + 1} de ${questions.length}</div>
                    <div class="question-text">${question.q}</div>
                    <div class="options">
                        ${question.o.map((option, index) => `
                            <div class="option ${answers[currentQuestion] === index ? 'selected' : ''}" onclick="selectOption(${index})">
                                <input type="radio" name="question${currentQuestion}" value="${index}" ${answers[currentQuestion] === index ? 'checked' : ''}>
                                <div class="option-indicator"></div>
                                <span class="option-label">${option}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;

            // Mostrar todo y ocultar loading
            if (loadingEl) loadingEl.style.display = 'none';
            if (examHeader) examHeader.style.display = 'block';
            container.style.display = 'block';
            if (navigation) navigation.style.display = 'flex';

            updateProgress();
            updateNavigation();
        }

        // Seleccionar opción
        window.selectOption = function(index) {
            answers[currentQuestion] = index;
            showQuestion();
        };

        // Actualizar progreso
        function updateProgress() {
            const progressEl = document.getElementById('progress');
            progressEl.innerHTML = questions.map((_, index) => `
                <div class="progress-dot ${index < currentQuestion ? 'completed' : ''} ${index === currentQuestion ? 'current' : ''}"></div>
            `).join('');
        }

        // Actualizar navegación
        function updateNavigation() {
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            const submitBtn = document.getElementById('submit-btn');
            
            if (!prevBtn || !nextBtn || !submitBtn) {
                console.error('Botones de navegación no encontrados');
                return;
            }
            
            prevBtn.disabled = currentQuestion === 0;
            
            if (currentQuestion === questions.length - 1) {
                nextBtn.style.display = 'none';
                submitBtn.style.display = 'block';
            } else {
                nextBtn.style.display = 'block';
                submitBtn.style.display = 'none';
            }
        }

        // Navegación
        window.previousQuestion = function() {
            if (currentQuestion > 0) {
                currentQuestion--;
                showQuestion();
            } else {
            }
        };

        window.nextQuestion = function() {
            if (currentQuestion < questions.length - 1) {
                currentQuestion++;
                showQuestion();
            } else {
            }
        };

        // Enviar examen
        window.submitExam = async function() {
            clearInterval(timerInterval);
            
            // Validar que todas las preguntas tengan respuesta
            let unansweredQuestions = [];
            questions.forEach((question, index) => {
                if (answers[index] === undefined || answers[index] === null || answers[index] === '') {
                    unansweredQuestions.push(index + 1);
                }
            });
            
            if (unansweredQuestions.length > 0) {
                const result = await Swal.fire({
                    icon: 'warning',
                    title: 'Preguntas sin responder',
                    html: `Las preguntas <strong>${unansweredQuestions.join(', ')}</strong> no tienen respuesta.<br><br>¿Deseas enviar el examen de todas formas?`,
                    showCancelButton: true,
                    confirmButtonText: '<i class="fas fa-flag-checkered"></i> Sí, enviar',
                    cancelButtonText: 'Continuar respondiendo',
                    confirmButtonColor: '#f87171',
                    cancelButtonColor: '#4f8ef7',
                    background: '#0f1f35',
                    color: '#f0f6ff'
                });
                if (!result.isConfirmed) {
                    // Re-iniciar timer para que no pierdan el tiempo
                    startTimer();
                    return;
                }
            }
            
            // Calcular puntuación
            let correct = 0;
            questions.forEach((question, index) => {
                if (answers[index] === question.a) {
                    correct++;
                }
            });
            
            const score = Math.round((correct / questions.length) * 100);
            
            try {
                // Guardar resultado del examen
                await examenes.guardarResultado(examId, score);
                
                // Guardar resultados en sessionStorage para result.html
                const resultadoCompleto = {
                    exam: examId,
                    score: score,
                    correct: correct,
                    total: questions.length,
                    answers: answers,
                    questions: questions
                };
                sessionStorage.setItem('certiweb_last_result', JSON.stringify(resultadoCompleto));
                
                // Si aprobó (60% o más), crear certificado automáticamente
                if (score >= 60) {
                    try {
                        await examenes.crearCertificado(usuario.id, examId);
                    } catch (certError) {
                        console.error('Error creando certificado:', certError);
                        // No fallamos el proceso si el certificado falla
                    }
                }
                
                window.location.href = `result.html?exam=${examId}&score=${score}&correct=${correct}&total=${questions.length}`;
            } catch (error) {
                console.error('Error guardando resultado:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Error al guardar',
                    text: 'No se pudo guardar el resultado. Por favor intenta nuevamente.',
                    confirmButtonColor: '#4f8ef7',
                    background: '#0f1f35',
                    color: '#f0f6ff'
                });
            }
        };

        // Iniciar examen — mostrar todo, ocultar loading
        const loadingEl = document.getElementById('loading');
        const headerEl = document.getElementById('exam-header-wrapper');
        if (loadingEl) loadingEl.style.display = 'none';
        if (headerEl) headerEl.style.display = 'block';
        document.getElementById('exam-content').style.display = 'block';
        document.getElementById('navigation').style.display = 'flex';
        
        showQuestion();
        startTimer();
    }
});

// --- RESULTADO Y CERTIFICADO PDF ---
if (window.location.pathname.endsWith('result.html')) {
    const usuario = utils.getUsuarioActual();
    if (!usuario || !usuario.username) window.location.href = 'index.html';
    
    // Mostrar nombre de usuario en el header
    const usernameDisplay = document.getElementById('username-display');
    if (usernameDisplay) usernameDisplay.textContent = usuario.username;

    const result = JSON.parse(sessionStorage.getItem('certiweb_last_result') || 'null');
    const section = document.getElementById('result-section');

    if (!result) {
        section.innerHTML = '<div class="result-card fail"><h2>No se encontró el resultado</h2><p>Por favor, vuelve a realizar el examen.</p><a href="exams.html" class="btn-action">Ir a Exámenes</a></div>';
    } else {
        const aprobado = result.score >= 60;
        
        // Efecto de Confetti si aprobó
        if (aprobado) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#003366', '#ff6b35', '#ffffff']
            });
        }

        section.innerHTML = `
            <div class="result-card ${aprobado ? 'success' : 'fail'}">
                <h1 class="result-title">${aprobado ? '¡Felicitaciones!' : 'Sigue practicando'}</h1>
                <p class="result-message">${aprobado ? 'Has aprobado el examen con éxito.' : 'No has alcanzado el puntaje mínimo para aprobar.'}</p>
                
                <div class="score-display ${aprobado ? 'success' : 'fail'}">
                    ${result.score}%
                </div>

                <div class="result-details">
                    <h3>Resumen del Examen</h3>
                    <p><b>Categoría:</b> ${result.exam.toUpperCase()}</p>
                    <p><b>Correctas:</b> ${result.correct} de ${result.total}</p>
                    <p><b>Estado:</b> ${aprobado ? 'APROBADO' : 'REPROBADO'}</p>
                </div>

                <div class="actions">
                    <button id='verRespuestas' class="btn-action">Ver Revisión</button>
                    ${aprobado ? "<button id='descargarPDF' class='btn-action success'><i class='fas fa-download'></i> Descargar Certificado</button>" : ''}
                    <a href='exams.html' class='btn-action'>Volver a Exámenes</a>
                    <a href='studies.html' class='btn-action'>Realizar Otro Curso</a>
                </div>
            </div>
        `;

        document.getElementById('verRespuestas').onclick = function () {
            let html = `
                <div class="result-card" style="max-width: 800px; margin: 0 auto; text-align: left;">
                    <h2 class="mb-4" style="text-align: center; color: white;">Revisión de Respuestas</h2>
                    <div class="text-start" style="margin-bottom: 2rem;">
            `;
            const examId = result.exam;
            const questions = examQuestions[examId];
            
            questions.forEach((q, i) => {
                const userA = result.answers[i];
                const isAnswered = userA !== undefined && userA !== null;
                const esCorrecta = isAnswered && userA === q.a;
                
                html += `
                    <div class="review-item ${esCorrecta ? 'correct' : 'incorrect'}">
                        <div class="review-question">${i + 1}. ${q.q}</div>
                        <div class="review-answer" style="color: ${esCorrecta ? 'var(--accent-success)' : 'var(--accent-error)'};">
                            Tu respuesta: <strong>${isAnswered ? q.o[userA] : 'Sin respuesta'}</strong>
                        </div>
                        ${!esCorrecta ? `<div class="review-answer" style="color: var(--accent-success);">Respuesta Correcta: <strong>${q.o[q.a]}</strong></div>` : `<div class="review-answer" style="color: var(--accent-success);">Respuesta Correcta: <strong>${q.o[q.a]}</strong></div>`}
                    </div>
                `;
            });
            
            html += `
                    </div>
                    <div style="text-align: center;">
                        <button onclick="location.reload()" class="btn-action">Volver al Resultado</button>
                    </div>
                </div>
            `;
            section.innerHTML = html;
            window.scrollTo(0, 0);
        };

        if (aprobado) {
            document.getElementById('descargarPDF').onclick = async function () {
                const { jsPDF } = window.jspdf;
                const doc = new jsPDF('l', 'mm', 'a4'); 
                const pageWidth = doc.internal.pageSize.getWidth();
                const pageHeight = doc.internal.pageSize.getHeight();

                // --- DISEÑO PREMIUM DEL CERTIFICADO ---
                
                // Fondo Oscuro
                doc.setFillColor(15, 23, 42); // slate-900
                doc.rect(0, 0, pageWidth, pageHeight, 'F');

                // Borde interior
                doc.setDrawColor(59, 130, 246); // blue-500
                doc.setLineWidth(2);
                doc.rect(10, 10, pageWidth - 20, pageHeight - 20);
                
                // Borde interior secundario
                doc.setDrawColor(255, 255, 255);
                doc.setLineWidth(0.5);
                doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

                // Formas geométricas en esquinas
                doc.setFillColor(59, 130, 246); // blue-500
                doc.triangle(10, 10, 50, 10, 10, 50, 'F');
                doc.triangle(pageWidth - 10, 10, pageWidth - 50, 10, pageWidth - 10, 50, 'F');
                doc.triangle(10, pageHeight - 10, 50, pageHeight - 10, 10, pageHeight - 50, 'F');
                doc.triangle(pageWidth - 10, pageHeight - 10, pageWidth - 50, pageHeight - 10, pageWidth - 10, pageHeight - 50, 'F');

                // Título Principal
                doc.setTextColor(255, 255, 255);
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(45);
                doc.text('CERTIFICADO DE APROBACIÓN', pageWidth / 2, 50, { align: 'center' });

                // Subtítulo
                doc.setFontSize(16);
                doc.setFont('helvetica', 'italic');
                doc.setTextColor(200, 200, 200);
                doc.text('Otorgado por la plataforma educativa CertiWebs a:', pageWidth / 2, 70, { align: 'center' });

                // Nombre del Usuario
                doc.setTextColor(255, 107, 53); // orange
                doc.setFontSize(36);
                doc.setFont('helvetica', 'bolditalic');
                doc.text(usuario.username.toUpperCase(), pageWidth / 2, 95, { align: 'center' });

                // Línea separadora
                doc.setDrawColor(255, 107, 53);
                doc.setLineWidth(1);
                doc.line(pageWidth / 2 - 80, 105, pageWidth / 2 + 80, 105);

                // Descripción
                doc.setTextColor(220, 220, 220);
                doc.setFontSize(16);
                doc.setFont('helvetica', 'normal');
                doc.text('Por haber demostrado sus conocimientos y aprobado el examen de:', pageWidth / 2, 125, { align: 'center' });

                // Nombre del Examen
                doc.setTextColor(59, 130, 246); // blue-500
                doc.setFontSize(28);
                doc.setFont('helvetica', 'bold');
                doc.text(result.exam.toUpperCase(), pageWidth / 2, 145, { align: 'center' });

                // Detalles y Fecha
                doc.setFontSize(14);
                doc.setTextColor(180, 180, 180);
                const fecha = new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
                doc.text(`Fecha: ${fecha}`, 40, pageHeight - 40);
                doc.text(`Puntaje obtenido: ${result.score}%`, 40, pageHeight - 30);

                // Firma Digital Simulada
                doc.setDrawColor(200, 200, 200);
                doc.setLineWidth(0.5);
                doc.line(pageWidth - 90, pageHeight - 40, pageWidth - 30, pageHeight - 40);
                doc.setFontSize(12);
                doc.setTextColor(200, 200, 200);
                doc.text('Dirección Académica', pageWidth - 60, pageHeight - 32, { align: 'center' });
                doc.text('CertiWebs UNL', pageWidth - 60, pageHeight - 25, { align: 'center' });

                // Guardar
                doc.save(`Certificado_CertiWebs_${usuario.username}_${result.exam}.pdf`);
            };
        }
    }
}


