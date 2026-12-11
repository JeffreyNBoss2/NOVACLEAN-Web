const form = document.querySelector('#contact-form');
if (form) {
  const choix = new URLSearchParams(location.search).get('forfait');
  const menu = form.querySelector('#forfait');
  if (Array.from(menu.options).some(option => option.value === choix)) menu.value = choix;
  const confirmation = document.querySelector('#confirmation');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) return;
    confirmation.textContent = "Demande validée" + (menu.value ? " pour le forfait " + menu.selectedOptions[0].text : "") + ". Simulation scolaire. Aucune donnée transmise.";
    confirmation.hidden = false;
    confirmation.scrollIntoView({ block: 'nearest' });
  });
  form.addEventListener('input', () => { confirmation.hidden = true; });
}
