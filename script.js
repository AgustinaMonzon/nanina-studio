const urlAPI = 'https://script.google.com/macros/s/AKfycbw87nIVDPQ6bNHsXONfJRHzXvfx_bX4GKhVJYxb8XWiuatDmtBeXHm_IC8RyiO7EzIyRA/exec';


// ==================== ARRAYS DE HORARIOS ====================
const hC = [
    "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", 
    "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", 
    "16:00", "16:30", "17:00", "17:30", "18:00"
]; 

const hManana = ["10:00", "10:30", "11:00", "11:30", "12:00"]; 

// ==================== DISPONIBILIDAD OCTUBRE 2026 ====================
const disp = {
    // Septiembre[cite: 1]
    "Martes 29": hC,      //[cite: 1]
    "Miércoles 30": hC,   //[cite: 1]

    // Octubre[cite: 1]
    "Jueves 1": hManana,   //[cite: 1]
    "Viernes 2": hManana,  //[cite: 1]
    // Sábado 3: NO DISPONIBLE[cite: 1]
    "Lunes 5": hManana,    //[cite: 1]
    "Martes 6": hManana,   //[cite: 1]
    //"Miércoles 7": hC,    //[cite: 1]
    "Jueves 8": hManana,   //[cite: 1]
    "Viernes 9": hManana,  //[cite: 1]
    "Sábado 10": hManana,  //[cite: 1]
    "Lunes 12": hManana,   //[cite: 1]
    "Martes 13": hManana,  //[cite: 1]
    "Miércoles 14": hC,   //[cite: 1]
    "Jueves 15": hC,      //[cite: 1]
    "Viernes 16": hManana, //[cite: 1]
    // Sábado 17: NO DISPONIBLE[cite: 1]
    "Lunes 19": hManana,   //[cite: 1]
    "Martes 20": hManana,  //[cite: 1]
    "Miércoles 21": hManana, //[cite: 1]
    "Jueves 22": hC,      //[cite: 1]
    "Viernes 23": hManana, //[cite: 1]
    "Sábado 24": hManana,  //[cite: 1]
    "Lunes 26": hManana,   //[cite: 1]
    "Martes 27": hManana,  //[cite: 1]
    "Miércoles 28": hManana, //[cite: 1]
    "Jueves 29": hManana,  //[cite: 1]
    "Viernes 30": hManana, //[cite: 1]
    "Sábado 31": hManana   //[cite: 1]
};

const nombresDias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const sD = document.getElementById('dia');
const sH = document.getElementById('hora');
let estrellasSel = 0;

const normalizar = (texto) => texto ? texto.toString().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim() : "";

function init() {
    const hoy = new Date().getDate();
    if (!sD) return;
    sD.innerHTML = '';

    Object.keys(disp).forEach(d => {
        const numeroDia = parseInt(d.match(/\d+/));

        // El truco del 32 para que salte a junio completo sin cortarse en el 10
        if (numeroDia >= hoy || (hoy === 31 && numeroDia < 32)) {
            let o = document.createElement('option');
            o.value = d; o.text = d;
            sD.appendChild(o);
        }
    });

    if (sD.options.length > 0) upd();
    cargarReseñas();

    const stars = document.querySelectorAll('.star');
    stars.forEach(s => {
        s.onclick = (e) => {
            estrellasSel = parseInt(e.target.getAttribute('data-value'));
            stars.forEach(x => {
                const val = parseInt(x.getAttribute('data-value'));
                x.classList.toggle('active', val <= estrellasSel);
            });
        };
    });
}

async function upd() {
    if (!sD.value) return;
    const dS = sD.value;
    const ahora = new Date();
    const hoyLabel = `${nombresDias[ahora.getDay()]} ${ahora.getDate()}`;
    sH.innerHTML = '<option>Cargando...</option>';

    try {
        const res = await fetch(`${urlAPI}?sheet=Agenda`);
        const data = await res.json();
        const ocupados = Array.isArray(data) ? data : (data.data || []);

        sH.innerHTML = '';
        (disp[dS] || []).forEach(h => {
            const [hT, mT] = h.split(':').map(Number);
            let yaPaso = (normalizar(dS) === normalizar(hoyLabel)) && (hT < ahora.getHours() || (hT === ahora.getHours() && mT <= ahora.getMinutes() + 5));

            const ocupado = ocupados.some(t => {
                const fE = normalizar(t.fecha);
                const fW = normalizar(dS);
                const hE = t.hora ? t.hora.toString().match(/(\d{1,2}):(\d{2})/)?.[0].padStart(5, '0') : "";
                return fE === fW && hE === h.padStart(5, '0');
            });

            if (!yaPaso && !ocupado) {
                let o = document.createElement('option');
                o.value = h; o.text = h + " hs";
                sH.appendChild(o);
            }
        });
        document.getElementById('btnWhatsapp').disabled = sH.options.length === 0;
    } catch (e) { sH.innerHTML = '<option>Error</option>'; }
}

function enviarTurno() {
    const msg = `Hola Nanina! 👋 Quiero reservar un turno para el ${sD.value} a las ${sH.value} hs.`;
    window.open(`https://wa.me/5493415778540?text=${encodeURIComponent(msg)}`, '_blank');
}

function toggleReviewForm() {
    const f = document.getElementById('form-opinion');
    f.style.display = (f.style.display === 'none' || f.style.display === '') ? 'block' : 'none';
}

async function enviarReseña() {
    const n = document.getElementById('rev-nombre').value;
    const c = document.getElementById('rev-comentario').value;
    if (!n || !c || estrellasSel === 0) return alert("Por favor completá todo.");

    try {
        await fetch(`${urlAPI}?sheet=Reseñas`, {
            method: 'POST', mode: 'no-cors',
            body: JSON.stringify({ nombre: n, estrellas: estrellasSel, comentario: c, fecha: new Date().toLocaleDateString('es-AR') })
        });
        alert("¡Gracias por tu opinión! 💕");
        location.reload();
    } catch (e) { alert("Error al enviar."); }
}

async function cargarReseñas() {
    const cont = document.getElementById('contenedor-resenas');
    try {
        const res = await fetch(`${urlAPI}?sheet=Reseñas`);
        const datos = await res.json();

        cont.innerHTML = ''; // Limpia el contenedor

        // === AGREGÁ ESTE BLOQUE AQUÍ ===
        if (!Array.isArray(datos) || datos.length === 0) {
            // Si no hay datos, muestra tu frase preferida con corazones
            cont.innerHTML = '<p class="sin-resenas">¡Sé la primera en opinar! 💕</p>';
            return; // Detiene la función aquí
        }
        // === FIN DEL BLOQUE ===

        // El resto del código para mostrar las reseñas existentes sigue igual...
        datos.reverse().slice(0, 10).forEach(r => {
            const div = document.createElement('div');
            div.className = 'resena-card';
            const e = parseInt(r.estrellas) || 5;
            div.innerHTML = `<strong>${r.nombre}</strong><div style="color:#C5A059">${'★'.repeat(e)}${'☆'.repeat(5 - e)}</div><p>${r.comentario}</p>`;
            cont.appendChild(div);
        });
    } catch (e) { cont.innerHTML = "No hay reseñas aún."; }
}

sD.onchange = upd;
window.onload = init;