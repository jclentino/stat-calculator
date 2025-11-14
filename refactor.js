/**
Función para calcular la media de una lista de números.
@param {number[]} numeros - Lista de números.
@returns {number} La media de la lista de números.
*/
const getMedia = (nums) => 
    nums.reduce((acum, num) => acum + num, 0) / nums.length


/**
Función para calcular la mediana de una lista de números.
@param {number[]} numeros - Lista de números.
@returns {number} La mediana de la lista de números.
*/
const getMediana = (nums) => {
    const sorted = [ ...nums ].sort((a,b) => a - b)
    return sorted.length % 2 === 0
        ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
        : sorted[(sorted.length - 1) / 2]
}


/**
Función para calcular la desviación estándar de una lista de números.
@param {number[]} numeros - Lista de números.
@returns {number} La desviación estándar de la lista de números.
*/
const getDesviacionEstandar = (nums) => {
    const desv = nums.map(n => (n - getMedia(nums)) ** 2)
    const varianza = desv.reduce((acum, d) => acum + d, 0) / nums.length
    return Math.sqrt(varianza)
}


/**
Función para calcular la media, mediana y desviación estándar de una lista de números.
@param {number[]} numeros - Lista de números.
@returns {Object} Objeto que contiene las estadísticas de la lista de números.
Las estadísticas son media, mediana y desviación estándar.
*/
const getStatistics = (nums) => ({
    media: getMedia(nums),
    mediana: getMediana(nums),
    desviacion: getDesviacionEstandar(nums)
})


/**
Función principal que llama a getStatistics para imprimir las estadísticas de la lista de números.
*/
const main = () => {
    const { media, mediana, desviacion } = getStatistics([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
    console.log(`Media: ${media}`)
    console.log(`Mediana: ${mediana}`)
    console.log(`Desviación estándar: ${desviacion}`)
}

main()
