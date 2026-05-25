// Task 4: delUser(number)
import { getServerURL } from "./task1.js";

export async function delUser(id) {
    try {
        const url = `${getServerURL()}/users/${id}`;

        const response = await fetch(url, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(`Error HTTP al intentar eliminar al usuario con id ${id}: ${response.status}`);
        }

        const resultado = await response.json();
        return resultado;

    } catch (error) {
        console.error("Hubo un error en la función delUser:", error);
    }
}
