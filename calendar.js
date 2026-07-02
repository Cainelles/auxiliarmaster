function getSemanaAtual() {
    const inicioAno = new Date("2026-01-01");
    const hoje = new Date();

    const diff = hoje - inicioAno;
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

    return Math.floor(dias / 7) + 1;
}

function getPeriodoSemana(semana) {
    const inicioAno = new Date("2026-01-01");

    const inicio = new Date(inicioAno);
    inicio.setDate(inicio.getDate() + (semana - 1) * 7);

    const fim = new Date(inicio);
    fim.setDate(fim.getDate() + 6);

    return `${inicio.toLocaleDateString()} - ${fim.toLocaleDateString()}`;
}

const semana = getSemanaAtual();

document.getElementById("semanaAtual").innerText = "Semana " + semana;
document.getElementById("periodoSemana").innerText = getPeriodoSemana(semana);