window.onload = async () => {
    const params = new URLSearchParams(location.search);
    const marca = params.get("marca");
    const tipo = params.get("tipo");

    document.getElementById("titolo").textContent = 
        "Listino " + marca.toUpperCase();

    const response = await fetch(`data/${marca}.${tipo}`);
    let products = [];

    if (tipo === "json") {
        products = await response.json();
    }

    else if (tipo === "xml") {
        const text = await response.text();
        const xml = new DOMParser().parseFromString(text, "text/xml");
        const items = xml.getElementsByTagName("prodotto");
        for (let item of items) {
            products.push({
                nome: item.querySelector("nome").textContent,
                prezzo: item.querySelector("prezzo").textContent
            });
        }
    }

    else if (tipo === "csv") {
        const text = await response.text();
        const rows = text.split("\n").slice(1);
        rows.forEach(r => {
            const [nome, prezzo] = r.split(",");
            products.push({ nome, prezzo });
        });
    }

    let html = "<table border='1'><tr><th>Nome</th><th>Prezzo</th><th>Select</th></tr>";
    let selectHtml = "";

    products.forEach((p, i) => {
        html += `
            <tr>
                <td>${p.nome}</td>
                <td>${p.prezzo} €</td>
                <td><input type="checkbox" name="prodotti[]" value="${p.nome}|${p.prezzo}"></td>
            </tr>
        `;
    });

    html += "</table>";
    document.getElementById("lista").innerHTML = html;
};
