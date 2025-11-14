/**
    Funcion usada por el HTML
*/
const calc = () => {
    const raw = document.getElementById("inputNums").value.trim()

    if (!raw || !/^[0-9,.\s]+$/.test(raw)) {
        alert("Ingresa números separados por comas :)")
        return
    }

    const nums = raw
        .split(",")
        .map(n => Number(n.trim()))
        .filter(n => !isNaN(n))

    const stats = getStatistics(nums)

    document.getElementById("results").innerHTML = `
        <li><strong>Media:</strong> ${stats.media}</li>
        <li><strong>Mediana:</strong> ${stats.mediana}</li>
        <li><strong>Desviacion estandar:</strong> ${stats.desviacion}</li>
    `
}
