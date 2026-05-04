const DATA_URL = 'storage/data.json'; 
let dataBase = []; // Variable global para manejar los datos cargados

async function loadData() {
    try {
        // Añadimos un timestamp para evitar que el navegador guarde en caché una versión vieja del JSON
        const response = await fetch(`${DATA_URL}?t=${new Date().getTime()}`);
        dataBase = await response.json();
        
        setupFilters();
        renderTable(dataBase);
    } catch (error) {
        console.error("Error cargando base de datos:", error);
        document.getElementById('tableBody').innerHTML = '<tr><td colspan="7">Error al cargar datos. Verifique la conexión con el almacenamiento.</td></tr>';
    }
}

function setupFilters() {
    const filterEmpresa = document.getElementById('filterEmpresa');
    // Limpiar opciones previas excepto la primera
    filterEmpresa.innerHTML = '<option value="todos">Todas las empresas</option>';
    
    // Obtener lista única de remitentes
    const empresas = [...new Set(dataBase.map(item => item.remitente))];
    
    empresas.forEach(emp => {
        const option = document.createElement('option');
        option.value = emp;
        option.textContent = emp;
        filterEmpresa.appendChild(option);
    });
}

function renderTable(data) {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';

    data.forEach(item => {
        const row = `
            <tr>
                <td>${item.fecha}</td>
                <td><strong>${item.remitente}</strong></td>
                <td><span class="highlight">${item.nit}</span></td>
                <td><span class="highlight">${item.factura}</span></td>
                <td>${item.tipo}</td>
                <td title="${item.cuerpo_correo}">${item.asunto_completo}</td> 
                <td><span class="status-pill">${item.estado}</span></td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function applyFilters() {
    const selEmpresa = document.getElementById('filterEmpresa').value;
    const selTipo = document.getElementById('filterTipo').value;
    const search = document.getElementById('quickSearch').value.toLowerCase();

    const filtered = dataBase.filter(item => {
        const matchesEmpresa = (selEmpresa === 'todos' || item.remitente === selEmpresa);
        const matchesTipo = (selTipo === 'todos' || item.tipo === selTipo);
        const matchesSearch = (item.nit.includes(search) || item.factura.toLowerCase().includes(search));
        
        return matchesEmpresa && matchesTipo && matchesSearch;
    });
    
    renderTable(filtered);
}

// Carga automática
window.onload = loadData;