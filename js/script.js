document.addEventListener('DOMContentLoaded', () => {
    //esta parte del js es para el cambio de tema de día a noche?, es lo que indica en la eva :3
    const themeBtn = document.getElementById('Modonoche');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            themeBtn.textContent = document.body.classList.contains('dark-mode') ? 'Modo Día' : 'Modo Noche';
        });
    }
     async function cargarServicios() {
        const container = document.getElementById('serviciosContainer');
        if (!container) return;
        
        try {
            const response = await fetch('https://ciisa.coningenio.cl/v1/services/', {
                headers: {
                    'Authorization': 'Bearer cii'
                }
            });
            
            if (!response.ok) throw new Error('Error al cargar servicios');
            
            const servicios = await response.json();
            container.innerHTML = ''; 
            
            servicios.forEach(servicio => {
                const card = document.createElement('div');
                card.className = 'service-card';
                
                const titulo = servicio.nombre || servicio.title || 'Servicio';
                const descripcion = servicio.descripcion || servicio.description || 'Sin descripción';
                
                card.innerHTML = `
                    <h3>${titulo}</h3>
                    <p>${descripcion}</p>
                `;
                container.appendChild(card);
            });
            
        } catch (error) {
            console.error('Error cargando servicios:', error);
            if (container) {
                container.innerHTML = '<p> Error al cargar servicios. Intente más tarde.</p>';
            }
        }
    }
    async function cargarNosotros() {
        // Solo ejecutar si estamos en la página de nosotros
        const container = document.getElementById('nosotrosContainer');
        if (!container) return;
        
        try {
            const response = await fetch('https://ciisa.coningenio.cl/v1/about-us/', {
                headers: {
                    'Authorization': 'Bearer cii'
                }
            });
            
            if (!response.ok) throw new Error('Error al cargar información');
            
            const data = await response.json();
            
            const mision = data.mision || data.mission || 'Transformar negocios a través de la tecnología';
            const vision = data.vision || data.vision || 'Ser líderes en innovación digital';
            const valores = data.valores || data.values || 'Innovación, calidad, compromiso';
            
            container.innerHTML = `
                <div class="about-card">
                    <h3>Misión</h3>
                    <p>${mision}</p>
                </div>
                <div class="about-card">
                    <h3>Visión</h3>
                    <p>${vision}</p>
                </div>
                <div class="about-card">
                    <h3>Valores</h3>
                    <p>${valores}</p>
                </div>
            `;
            
        } catch (error) {
            console.error('Error cargando nosotros:', error);
            if (container) {
                container.innerHTML = '<p> Error al cargar información intente más tarde.</p>';
            }
        }
    }
    cargarServicios();
    cargarNosotros();
    //Parte del jv para que el formulario sea mejor
    const form = document.getElementById('contactoFormulario');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const servicio = document.getElementById('servicio')?.value;
            const mensaje = document.getElementById('mensaje').value;
            const errorNombre = document.getElementById('error-nombre');
            
            // Validación nombre
            if (nombre.length < 3) {
                if (errorNombre) errorNombre.textContent = "Nombre debe tener al menos 3 caracteres.";
                return;
            } else if (errorNombre) {
                errorNombre.textContent = "";
            }
            
            // Validación servicio
            if (!servicio) {
                alert("Debe seleccionar un servicio");
                return;
            }
            
            // Validación mensaje
            if (mensaje.length < 10) {
                alert("El mensaje debe tener al menos 10 caracteres");
                return;
            }

            console.log("%c Formulario Validado", "color: #0b066d; font-weight: bold;");
            console.table({
                nombre: nombre,
                servicio: servicio,
                mensaje: mensaje,
                fecha: new Date().toLocaleString()
            });
            alert("Mensaje enviado. Revisa la consola.");
            form.reset();
        });
    }

});