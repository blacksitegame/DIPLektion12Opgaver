// opgave12.1.js
const earthquakeUrl = // https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php 
    'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson';

async function get(url) {
    const respons = await fetch(url);
    if (respons.status !== 200) // OK
        throw new Error(respons.status);
    return await respons.json();
}

async function showEarthQuakesOver5(url, amount) {
    const data = await get(url);
    data.sortedFeatures = data.features.sort((a, b) => b.properties.mag - a.properties.mag);
            const tableDiv = document.getElementById('tableDiv');
            const table = document.createElement('table');
            const headerRow = document.createElement('tr');
            const headers = ['Place', 'Magnitude', 'Time'];
            headers.forEach(headerText => {
                const header = document.createElement('th');
                header.textContent = headerText;
                headerRow.appendChild(header);
            });
            table.appendChild(headerRow);
            data.features.forEach(eq => {
                if (eq.properties.mag >= amount) {
                    const row = document.createElement('tr');
                    const placeCell = document.createElement('td');
                    placeCell.textContent = eq.properties.place;
                    row.appendChild(placeCell);

                    const magCell = document.createElement('td');
                    magCell.textContent = eq.properties.mag;
                    row.appendChild(magCell);

                    const timeCell = document.createElement('td');
                    const date = new Date(eq.properties.time);
                    timeCell.textContent = date.toLocaleString();
                    row.appendChild(timeCell);
                    table.appendChild(row);
                }
            })
            tableDiv.appendChild(table);
}

async function createButtonAndTextFieldMagnitude() {
    const buttonDiv = document.getElementById('buttonDiv');
    const button = document.createElement('button');
    button.textContent = 'Show Earthquakes Over Magnitude';
    const input = document.createElement('input');
    input.type = 'number';
    input.placeholder = 'Enter magnitude';
    buttonDiv.appendChild(input);
    buttonDiv.appendChild(button);
    button.onclick = async () => {
        document.getElementById('tableDiv').innerHTML = '';
        await
        showEarthQuakesOver5(earthquakeUrl, parseFloat(input.value));
    }
}

async function main() {
    try {
        await createButtonAndTextFieldMagnitude();
    } catch (error) {
        console.error('Error fetching earthquake data:', error);
    }

}

main();