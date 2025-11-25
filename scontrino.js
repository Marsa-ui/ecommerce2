async function generaPDF() {
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF();

    pdf.setFontSize(18);
    pdf.text("Scontrino Fiscale", 10, 20);

    pdf.setFontSize(12);
    let y = 40;

    const selected = document.querySelectorAll(".prod:checked");

    if (selected.length === 0) {
        alert("Nessun prodotto selezionato!");
        return;
    }

    selected.forEach(item => {
        const [nome, prezzo] = item.value.split("|");

        pdf.text(`${nome} - ${prezzo} €`, 10, y);
        y += 10;
    });

    pdf.save("scontrino.pdf");
}
