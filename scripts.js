$(document).ready(function() {
    
    // 1. Animación del texto Hero al cargar la página (Punto requerido)
    $("#animar-hero").fadeIn(2000);

    // 2. Contador animado para las estadísticas (Punto requerido)
    $('.num-animar').each(function() {
        var $this = $(this);
        var target = $this.data('valor'); 
        
        $({ countNum: 0 }).animate({
            countNum: target
        }, {
            duration: 2500,
            easing: 'swing',
            step: function() {
                $this.text(Math.floor(this.countNum));
            },
            complete: function() {
                $this.text(this.countNum);
            }
        });
    });

    // 1. Lógica del Filtro de Destinos
    $('#botones-filtro button').click(function() {
        // a. Cambiamos el estilo del botón activo
        $('#botones-filtro button').removeClass('active');
        $(this).addClass('active');

        // b. Averiguamos qué categoría quiere ver el turista
        var filtro = $(this).data('filtro');

        // c. Aplicamos el filtro usando .hide(), .show() y .filter()
        if (filtro === 'todos') {
            $('.item-destino').show(500);
        } else {
            $('.item-destino').hide(500);
            $('.item-destino').filter('.' + filtro).show(500);
        }
    });

    // 2. Lógica del Efecto Zoom en las Tarjetas
    $('.tarjeta-zoom').hover(
        function() {
            // Cuando el mouse ENTRA a la tarjeta
            $(this).find('.img-zoom').addClass('zoom-activo');
        }, 
        function() {
            // Cuando el mouse SALE de la tarjeta
            $(this).find('.img-zoom').removeClass('zoom-activo');
        }
    );

    // =========================================
    // LÓGICA DEL FLIP CARD (Toggle)
    // =========================================
    $('.btn-flip').click(function(e) {
        e.preventDefault();
        // $(this) es el botón. .closest() busca al padre principal de esa tarjeta específica.
        // .toggleClass() agrega la clase si no la tiene, o se la quita si ya la tiene.
        $(this).closest('.flip-card-inner').toggleClass('is-flipped');
    });

    // =========================================
    // LÓGICA DEL SISTEMA DE RATING (Estrellas)
    // =========================================
    
    // 1. Efecto Hover (Al pasar el mouse)
    $('.star-item').hover(
        function() {
            // Cuando el mouse entra
            var valorActual = $(this).data('value'); // Leemos qué estrella estamos tocando (1, 2, 3...)
            var contenedor = $(this).parent();

            // Recorremos todas las estrellas de ESE contenedor
            contenedor.find('.star-item').each(function() {
                if ($(this).data('value') <= valorActual) {
                    $(this).addClass('hovered'); // Pintamos esta y las anteriores
                } else {
                    $(this).removeClass('hovered'); // Limpiamos las siguientes
                }
            });
        },
        function() {
            // Cuando el mouse sale, quitamos el efecto hover de todas
            $(this).parent().find('.star-item').removeClass('hovered');
        }
    );

    // 2. Efecto Click (Para fijar la calificación)
    $('.star-item').click(function() {
        var valorElegido = $(this).data('value');
        var contenedor = $(this).parent();

        // Guardamos el valor por si se enviara a una base de datos
        contenedor.data('rating', valorElegido);

        // Recorremos y dejamos pintadas (clase 'active') las estrellas definitivas
        contenedor.find('.star-item').each(function() {
            if ($(this).data('value') <= valorElegido) {
                $(this).addClass('active');
            } else {
                $(this).removeClass('active');
            }
        });
    });

    // =========================================
    // 5. CONTACTO: VALIDACIÓN EN TIEMPO REAL
    // =========================================

    // Validar Nombre mientras el usuario tipea
    $('#nombre').on('input', function() {
        var valor = $(this).val().trim(); // .val() obtiene lo escrito, .trim() borra espacios extra
        
        if (valor.length >= 3) {
            // Si es válido, aplicamos las clases de éxito de Bootstrap
            $(this).removeClass('is-invalid').addClass('is-valid');
        } else {
            // Si no es válido, aplicamos las clases de error
            $(this).removeClass('is-valid').addClass('is-invalid');
        }
    });

    // Validar Email con Expresión Regular básica
    $('#email').on('input', function() {
        var valor = $(this).val().trim();
        // Expresión regular simple para verificar que tenga "@" y un "."
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

        if (emailRegex.test(valor)) {
            $(this).removeClass('is-invalid').addClass('is-valid');
        } else {
            $(this).removeClass('is-valid').addClass('is-invalid');
        }
    });

    // Validar Mensaje (solo que no esté vacío)
    $('#mensaje').on('input', function() {
        var valor = $(this).val().trim();
        if (valor.length > 0) {
            $(this).removeClass('is-invalid').addClass('is-valid');
        } else {
            $(this).removeClass('is-valid').addClass('is-invalid');
        }
    });

    // =========================================
    // 6. CONTACTO: ENVÍO, SPINNER Y MODAL
    // =========================================

    $('#form-contacto').on('submit', function(event) {
        // 1. Evitamos que el formulario recargue la página (comportamiento por defecto)
        event.preventDefault();

        // 2. Verificamos si todo es válido antes de enviar
        var esValido = true;
        
        // Forzamos la validación de los campos vacíos si intentan enviar sin tocar nada
        if ($('#nombre').val().trim().length < 3) { $('#nombre').addClass('is-invalid'); esValido = false; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#email').val().trim())) { $('#email').addClass('is-invalid'); esValido = false; }
        if ($('#mensaje').val().trim().length === 0) { $('#mensaje').addClass('is-invalid'); esValido = false; }

        // Si hay errores, detenemos el código aquí
        if (!esValido) {
            return; 
        }

        // 3. Si todo está perfecto, iniciamos la animación de envío
        var btnEnviar = $('#btn-enviar');
        var textoBtn = $('.texto-btn');
        var spinner = $('#spinner-carga');

        // Desactivamos el botón para evitar clics dobles, ocultamos texto y mostramos spinner
        btnEnviar.prop('disabled', true);
        textoBtn.text('Enviando...');
        spinner.removeClass('d-none');

        // 4. Simulamos una llamada a un servidor (Ajax) con un retraso de 2 segundos (2000 ms)
        setTimeout(function() {
            
            // Volvemos el botón a la normalidad
            btnEnviar.prop('disabled', false);
            textoBtn.text('Enviar Mensaje');
            spinner.addClass('d-none');

            // Limpiamos los campos del formulario y quitamos las clases verdes
            $('#form-contacto')[0].reset();
            $('.form-control').removeClass('is-valid is-invalid');

            // 5. Mostramos el Modal de Confirmación que pide el TP
            $('#modalConfirmacion').modal('show');

        }, 2000); // Fin del setTimeout de 2 segundos
    });

    // =========================================
    // 7. PRECIOS: INICIALIZAR TOOLTIPS
    // =========================================
    
    // Bootstrap requiere que busquemos todos los elementos con data-bs-toggle="tooltip" y los activemos
    $('[data-bs-toggle="tooltip"]').tooltip();


    // =========================================
    // 8. PRECIOS: HOVER DINÁMICO EN TABLA
    // =========================================
    
    $('.plan-celda').hover(
        function() {
            // Cuando el mouse entra a una celda
            var numColumna = $(this).data('col'); // Leemos de qué columna es (1, 2 o 3)
            
            // Buscamos TODAS las celdas que compartan ese número y las pintamos
            $('[data-col="' + numColumna + '"]').addClass('columna-activa');
        },
        function() {
            // Cuando el mouse sale, quitamos el color
            var numColumna = $(this).data('col');
            $('[data-col="' + numColumna + '"]').removeClass('columna-activa');
        }
    );

    // =========================================
    // 9. BLOG: FILTRO DE CATEGORÍAS
    // =========================================
    $('#filtros-blog button').click(function() {
        $('#filtros-blog button').removeClass('active');
        $(this).addClass('active');

        var categoria = $(this).data('cat');

        if (categoria === 'todos') {
            $('.item-blog').fadeIn(500);
        } else {
            $('.item-blog').hide();
            $('.item-blog.' + categoria).fadeIn(500);
        }
    });

    // =========================================
    // 10. BLOG: COMENTARIOS SIMULADOS
    // =========================================
    $('#form-comentario').submit(function(e) {
        e.preventDefault();
        
        var mensaje = $('#texto-comentario').val();
        
        if (mensaje.trim() !== "") {
            // Creamos el HTML del nuevo comentario
            var nuevoComentario = `
                <div class="d-flex mb-3 border-bottom pb-2 animate__animated animate__fadeIn">
                    <i class="bi bi-person-circle fs-3 me-3 text-primary"></i>
                    <div>
                        <h6 class="mb-0 fw-bold">Visitante</h6>
                        <p class="text-muted small">${mensaje}</p>
                    </div>
                </div>`;
            
            // Lo agregamos al principio de la lista
            $('#lista-comentarios').prepend(nuevoComentario);
            
            // Limpiamos el campo
            $('#texto-comentario').val("");
        }
    });

    // =========================================
    // 11. BLOG: ANIMACIÓN AL HACER SCROLL
    // =========================================
    $(window).scroll(function() {
        $('.scroll-anim').each(function() {
            var posicionElemento = $(this).offset().top;
            var posicionScroll = $(window).scrollTop() + $(window).height() * 0.9; // 90% de la pantalla

            if (posicionScroll > posicionElemento) {
                $(this).addClass('aparecer');
            }
        });
    });
    
    // Disparar el scroll una vez al cargar por si hay elementos visibles de entrada
    $(window).trigger('scroll');

    // =========================================
    // 12. MÓDULO EDUCATIVO: PHISHING
    // =========================================
    
    var trampasEncontradas = 0;
    var listaTrampas = []; // Para no contar dos veces la misma

    $('.trampa').click(function() {
        var $esteElemento = $(this);
        var explicacion = $esteElemento.data('info');

        // Si este elemento no fue clickeado antes
        if (!$esteElemento.hasClass('trampa-descubierta')) {
            
            // 1. Marcamos como descubierta
            $esteElemento.addClass('trampa-descubierta');
            
            // 2. Sumamos al contador
            trampasEncontradas++;
            $('#contador-trampas').text(trampasEncontradas);

            // 3. Mostramos el feedback con jQuery
            $('#feedback-phishing').removeClass('d-none').hide().fadeIn();
            $('#texto-explicacion').text(explicacion);

            // 4. Si encontró las 3, felicitamos
            if (trampasEncontradas === 3) {
                setTimeout(function() {
                    alert("¡Excelente! Has identificado todas las señales de fraude. Recuerda: las entidades oficiales nunca te presionarán ni usarán correos informales.");
                }, 500);
            }
        } else {
            // Si ya la había clickeado, solo refrescamos la explicación
            $('#texto-explicacion').text(explicacion);
        }
    });

    // Resetear el juego cuando se cierra el modal
    $('#modalPhishing').on('hidden.bs.modal', function () {
        trampasEncontradas = 0;
        $('#contador-trampas').text('0');
        $('.trampa').removeClass('trampa-descubierta');
        $('#feedback-phishing').addClass('d-none');
    });
});