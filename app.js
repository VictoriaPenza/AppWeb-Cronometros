let maxCronos = 20;
let cronometros = [];


function crearCronometro() {
    if (cronometros.length >= maxCronos) {
        console.warn(`Se alcanzó el límite de ${maxCronos} cronómetros.`);
        return;
    }

    
    let tiempoTranscurrido = 0;
    let horaInicio = 0;         
    let interval = null;        
    // ----------------------------------------------------

    
    let div = document.createElement("div");
    div.classList.add("cronometro");

    let label = document.createElement("input");
    label.placeholder = "Nombre...";

    let display = document.createElement("h2");
    display.textContent = "00:00:00"; // Inicial

    let btnStart = document.createElement("button");
    btnStart.textContent = "▶"; // Iniciar

    let btnReset = document.createElement("button");
    btnReset.textContent = "🔄"; // Resetear

    let btnDelete = document.createElement("button");
    btnDelete.textContent = "🗑️"; // Eliminar
    btnDelete.classList.add("danger");

    let btnsContainer = document.createElement("div");
    btnsContainer.classList.add("btns");

    btnsContainer.append(btnStart, btnReset, btnDelete);
    // ------------------------------------

    
    function actualizar() {
        let totalSegundos = Math.floor(tiempoTranscurrido / 1000);

        let h = String(Math.floor(totalSegundos / 3600)).padStart(2, '0');
        let m = String(Math.floor((totalSegundos % 3600) / 60)).padStart(2, '0');
        let s = String(totalSegundos % 60).padStart(2, '0');

        display.textContent = `${h}:${m}:${s}`;
    }


    btnStart.onclick = () => {
        if (interval) {
            // PAUSAR
            clearInterval(interval);
            interval = null;
            btnStart.textContent = "▶";

            
            tiempoTranscurrido += Date.now() - horaInicio;

            div.classList.remove("activo");
            div.classList.add("pausado");

        } else {
            // INICIAR/REANUDAR
            
            horaInicio = Date.now();

            
            interval = setInterval(() => {
                
                let tiempoPasado = Date.now() - horaInicio;

                
                tiempoTranscurrido = tiempoTranscurrido + tiempoPasado;

                actualizar();

                
                horaInicio = Date.now();
            }, 100);

            btnStart.textContent = "⏸";

            div.classList.remove("pausado");
            div.classList.add("activo");
        }
    };

    btnReset.onclick = () => {
        
        tiempoTranscurrido = 0;
        horaInicio = 0; 
        clearInterval(interval);
        interval = null;
        btnStart.textContent = "▶";
        actualizar(); 

        div.classList.remove("activo", "pausado");
    };

    btnDelete.onclick = () => {
        clearInterval(interval);
        div.remove();

        
        cronometros = cronometros.filter(c => c !== div);

        
    };

    
    div.append(label, display, btnsContainer);

    // Asegúrate de que existe un elemento con id="contenedor" en tu HTML
    document.getElementById("contenedor").appendChild(div);
    cronometros.push(div);
}


for (let i = 0; i < maxCronos; i++) {
    crearCronometro();
}