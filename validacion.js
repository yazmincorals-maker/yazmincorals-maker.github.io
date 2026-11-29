const formulario = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

const campos = {
    nombre: document.getElementById("nombre"),
    paterno: document.getElementById("paterno"),
    materno: document.getElementById("materno"),
    fechaNacimiento: document.getElementById("fechaNacimiento"),
    edad: document.getElementById("edad"),
    correo: document.getElementById("correo"),
    telefono: document.getElementById("telefono")
};

// Convierte los nombres y apellidos a mayúsculas.
["nombre", "paterno", "materno"].forEach((id) => {
    campos[id].addEventListener("input", () => {
        const posicion = campos[id].selectionStart;
        campos[id].value = campos[id].value.toLocaleUpperCase("es-MX");
        campos[id].setSelectionRange(posicion, posicion);
        validarCampo(id);
    });
});

// En edad y teléfono solo se permiten números.
["edad", "telefono"].forEach((id) => {
    campos[id].addEventListener("input", () => {
        campos[id].value = campos[id].value.replace(/\D/g, "");
        validarCampo(id);
    });
});

campos.correo.addEventListener("input", () => validarCampo("correo"));

function esValido(id) {
    const valor = campos[id].value.trim();

    if (["nombre", "paterno", "materno"].includes(id)) {
        return /^[A-ZÁÉÍÓÚÜÑ]+(?:[ '-][A-ZÁÉÍÓÚÜÑ]+)*$/.test(valor);
    }

    if (id === "edad") {
        return /^\d{2}$/.test(valor);
    }

    if (id === "correo") {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    }

    if (id === "telefono") {
        return /^\d{10}$/.test(valor);
    }
    if (id === "fechaNacimiento") {
        if(!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
        const fecha = new Date(valor + "T00:00:00");
        const hoy =new Date();
        hoy.setHours(0, 0, 0, 0);
        return !isNaN(fecha) && fecha <= hoy;
    }
    return false;
}

function validarCampo(id) {
    const input = campos[id];
    const estado = input.parentElement.querySelector(".estado");
    const tieneContenido = input.value.trim() !== "";

    input.classList.remove("correcto", "incorrecto");
    estado.classList.remove("correcto", "incorrecto");

    if (!tieneContenido) {
        estado.textContent = "";
        return false;
    }

    if (esValido(id)) {
        input.classList.add("correcto");
        estado.classList.add("correcto");
        estado.textContent = "✓";
        return true;
    }

    input.classList.add("incorrecto");
    estado.classList.add("incorrecto");
    estado.textContent = "✗";
    return false;
}

Object.keys(campos).forEach((id) => {
    campos[id].addEventListener("blur", () => validarCampo(id));
});

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const resultados = Object.keys(campos).map((id) => validarCampo(id));
    const todoCorrecto = resultados.every(Boolean);

    if (todoCorrecto) {
        mensaje.textContent = "¡Formulario enviado correctamente!";
        mensaje.className = "mensaje exito";
    } else {
        mensaje.textContent = "Revisa los campos marcados con ✗ o que estén vacíos.";
        mensaje.className = "mensaje error";
    }
});
