// Queremos 2 funciones que nos permitan trabajar con la fecha 
// Timestamp y la fecha en un formato largo
// Timestamp: nos devuelve los milisegundos desde 1970 hasta la fecha actual
// Fecha en formato largo: nos devuelve la fecha en un formato legible por humanos

function getTimestamp() {
    return Date.now();
}

function getLongTime(locale = 'es-ES') {
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short'
    };

    return new Date().toLocaleString(locale, options);
}

module.exports = {
    getTimestamp,
    getLongTime
};
