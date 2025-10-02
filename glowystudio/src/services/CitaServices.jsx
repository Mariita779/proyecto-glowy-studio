/* GET */
async function getCitas() {
    try {
        const response = await fetch('http://localhost:3001/citas', {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });
        return await response.json();
    } catch (error) {
        console.error("ERROR al obtener los usuarios", error);
        throw error;
    }
}

/* POST */
async function postCitas(userObj) {
    try {
        const response = await fetch('http://localhost:3001/citas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userObj)
        });
        return await response.json();
    } catch (error) {
        console.error("ERROR al registrar el usuario", error);
        throw error;
    }
}

/* PATCH */
async function patchCitas(id, data) {
    try {
        const response = await fetch('http://localhost:3001/citas/'+id, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await response.json();
    } catch (error) {
        console.error("ERROR al actualizar el usuario", error);
        throw error;
    }
}

/* DELETE */
async function deleteCitas(id) {
    try {
        const response = await fetch('http://localhost:3001/cita/'+id, {
            method: 'DELETE'
        });
        return await response.json();
    } catch (error) {
        console.error("ERROR al eliminar el usuario", error);
        throw error;
    }
}
