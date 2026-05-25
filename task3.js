// Task 3: addUser(first_name, last_name, email)

import { getServerURL } from "./task1.js";

export async function addUser(primer_nombre, apellido, correo_electronico) {
    try {
        const url = `${getServerURL()}/users`;

        const nuevoUsuario = {
            Nombre: primer_nombre,
            Apellido: apellido,
            email: correo_electronico
        };

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(nuevoUsuario)
        });

        if (!response.ok) {
            throw new Error(`Error HTTP al agregar usuario: ${response.status}`);
        }

        const usuarioCreado = await response.json();
        return usuarioCreado;

    } catch (error) {
        console.error("Hubo un error en la función addUser:", error);
    }
}