let maxCronos = 20;
let cronometros = [];


function crearCronometro() {
    if (cronometros.length >= maxCronos) return;

    let tiempo = 0;
    let interval = null;

    let div = document.createElement("div");
    div.classList.add("cronometro");

    let label = document.createElement("input");
    label.placeholder = "Nombre...";

    let display = document.createElement("h2");
    display.textContent = "00:00:00";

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


    function actualizar() {
        let h = String(Math.floor(tiempo / 3600)).padStart(2, '0');
        let m = String(Math.floor((tiempo % 3600) / 60)).padStart(2, '0');
        let s = String(tiempo % 60).padStart(2, '0');
        display.textContent = `${h}:${m}:${s}`;
    }


    btnStart.onclick = () => {
        if (interval) {
            // PAUSAR
            clearInterval(interval);
            interval = null;
            btnStart.textContent = "▶"; // Mostrar Play

            // Acción CSS: Cambiar a estado pausado (amarillo)
            div.classList.remove("activo");
            div.classList.add("pausado");

        } else {
            // INICIAR/REANUDAR
            interval = setInterval(() => {
                tiempo++;
                actualizar();
            }, 1000);
            btnStart.textContent = "⏸";

            // 💡 
            div.classList.remove("pausado");
            div.classList.add("activo");
        }
    };


    btnReset.onclick = () => {
        tiempo = 0;
        actualizar();
        clearInterval(interval);
        interval = null;
        btnStart.textContent = "▶";


        div.classList.remove("activo", "pausado");
    };


    btnDelete.onclick = () => {
        clearInterval(interval);
        div.remove();

        cronometros = cronometros.filter(c => c !== div);

        crearCronometro();
    };


    div.append(label, display, btnsContainer);


    document.getElementById("contenedor").appendChild(div);
    cronometros.push(div);
}


for (let i = 0; i < maxCronos; i++) {
    crearCronometro();
}