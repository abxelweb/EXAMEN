function switchScreen(screenId, btnElement) {
  document.querySelectorAll('.screen-frame').forEach(el => el.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');

  document.querySelectorAll('.switcher-btn').forEach(btn => btn.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');
}

function toggleAccordion(id) {
  const el = document.getElementById(id);
  el.classList.toggle('open');
}

function irARevisionRapida() {
  const thirdBtn = document.querySelectorAll('.switcher-btn')[2];
  switchScreen('screen3', thirdBtn);
}

function responderIA1(tema) {
  const output = document.getElementById('iaOutput1');
  if (tema === 'mora') {
    output.innerHTML = '<strong>Mora:</strong> Es un recargo diario pequeño que se suma si pagas después de la fecha límite. Pagar hoy evita ese gasto extra.';
  } else {
    output.innerHTML = '<strong>Cálculo de S/ 240:</strong> Corresponde al 8% de tus ingresos declarados en el mes (S/ 3,000), según tus recibos emitidos.';
  }
}

function simularImpactoRegimen() {
  toggleAccordion('simuladorBox2');
}

function validarDireccionPaso2() {
  const input = document.getElementById('inputDireccion').value.trim();
  const icon = document.getElementById('iconDir');
  const statusText = document.getElementById('statusDirText');
  const btn = document.getElementById('btnContinuar2');
  const bar = document.getElementById('progressBar2');
  const pct = document.getElementById('progressPercent');

  if (input.length >= 6) {
    icon.className = 'status-icon-ok';
    icon.textContent = '✓';
    statusText.style.color = '#108956';
    statusText.textContent = 'Dirección lista para continuar';
    btn.disabled = false;
    bar.style.width = '75%';
    pct.textContent = '75% completado';
  } else {
    icon.className = 'status-icon-warn';
    icon.textContent = '!';
    statusText.style.color = '#B45309';
    statusText.textContent = 'Falta completar abajo para continuar';
    btn.disabled = true;
    bar.style.width = '50%';
    pct.textContent = '50% completado';
  }
}

function guardarBorradorPaso2() {
  const box = document.getElementById('feedbackPaso2');
  box.classList.add('visible');
  box.innerHTML = '<strong>✓ Borrador guardado de forma segura:</strong> Puedes cerrar la aplicación y retomar exactamente en el Paso 2 cuando vuelvas.';
}

function avanzarPaso2() {
  const box = document.getElementById('feedbackPaso2');
  box.classList.add('visible');
  box.innerHTML = '<strong>✓ Requisitos validados:</strong> Avanzando al Paso 3 (Confirmación de régimen y generación de RUC).';
}

let ingresos = 4500;
let deducciones = 600;

function editarMonto(tipo) {
  if (tipo === 'ingresos') {
    const nuevo = prompt('Ingresa el monto corregido de Ingresos del mes (S/):', ingresos);
    if (nuevo !== null && !isNaN(parseFloat(nuevo)) && parseFloat(nuevo) >= 0) {
      ingresos = parseFloat(nuevo);
    }
  } else {
    const nuevo = prompt('Ingresa el monto corregido de Deducciones / Compras (S/):', deducciones);
    if (nuevo !== null && !isNaN(parseFloat(nuevo)) && parseFloat(nuevo) >= 0) {
      deducciones = parseFloat(nuevo);
    }
  }
  const base = Math.max(0, ingresos - deducciones);
  const impuesto = (base * 0.10).toFixed(2);

  document.getElementById('valIngresos').textContent = ingresos.toLocaleString('es-PE', { minimumFractionDigits: 2 });
  document.getElementById('valDeducciones').textContent = deducciones.toLocaleString('es-PE', { minimumFractionDigits: 2 });
  document.getElementById('valTotal').textContent = 'S/ ' + impuesto;
}

function toggleBotonEnviar() {
  const checked = document.getElementById('checkAutorizo').checked;
  document.getElementById('btnEnviarFinal').disabled = !checked;
}

function enviarDeclaracionSegura() {
  const btn = document.getElementById('btnEnviarFinal');
  const constancia = document.getElementById('constanciaFinal');

  btn.disabled = true;
  btn.textContent = '⏳ Procesando envío seguro (No cierres)...';

  setTimeout(() => {
    btn.textContent = '✓ Declaración enviada';
    constancia.classList.add('visible');
  }, 900);
}

function mostrarPrivacidadModal() {
  alert(
    'CENTRO DE PRIVACIDAD Y SEGURIDAD — SUNAT CONECTA\n\n' +
    '• Tus datos tributarios están cifrados de extremo a extremo.\n' +
    '• Ningún cálculo sugerido por IA se envía sin tu autorización manual.\n' +
    '• Puedes revisar o revocar permisos en cualquier momento.'
  );
}