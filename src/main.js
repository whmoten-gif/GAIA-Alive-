import { ABILITIES, GAIA_CLASSES, RACE_TYPES, RACE_SIZES, getClassRule, buildRaceCore, assignAbilityQualities } from './gaiaRules.js';

const form = document.querySelector('#character-form');
const classSelect = document.querySelector('#class-select');
const typeSelect = document.querySelector('#type-select');
const sizeSelect = document.querySelector('#size-select');
const abilityOptions = document.querySelector('#ability-options');
const superbHelp = document.querySelector('#superb-help');
const summary = document.querySelector('#summary');

function addOptions(select, values) {
  select.innerHTML = values.map((value) => `<option value="${value}">${value}</option>`).join('');
}

function selectedSuperbAbilities() {
  return [...abilityOptions.querySelectorAll('input:checked')].map((input) => input.value);
}

function renderAbilities() {
  const classRule = getClassRule(classSelect.value);
  superbHelp.textContent = `${classRule.name} characters choose ${classRule.classNumber} Superb ${classRule.classNumber === 1 ? 'ability' : 'abilities'}.`;
  abilityOptions.innerHTML = ABILITIES.map((ability) => `
    <label class="ability-card">
      <input type="checkbox" value="${ability}" />
      <span>${ability}</span>
    </label>
  `).join('');
  [...abilityOptions.querySelectorAll('input')].slice(0, classRule.classNumber).forEach((input) => { input.checked = true; });
}

function enforceSuperbLimit(event) {
  const classRule = getClassRule(classSelect.value);
  const checked = [...abilityOptions.querySelectorAll('input:checked')];
  if (checked.length > classRule.classNumber) event.target.checked = false;
}

function renderSummary() {
  const classRule = getClassRule(classSelect.value);
  const selected = selectedSuperbAbilities();
  const raceCore = buildRaceCore(typeSelect.value, sizeSelect.value);
  const qualities = assignAbilityQualities(classRule, selected);
  summary.innerHTML = `
    <div class="stat-grid">
      <div><strong>Class</strong><span>${classRule.name} +${classRule.classNumber}</span></div>
      <div><strong>Entry</strong><span>${classRule.entryPercent}% · $${classRule.entryCost.toFixed(2)}</span></div>
      <div><strong>Duc’ets</strong><span>${classRule.ducats.toLocaleString()}.D</span></div>
      <div><strong>Race</strong><span>${typeSelect.value} · ${sizeSelect.value}</span></div>
    </div>
    <h3>Creature Type</h3>
    <table class="creature-table">
      <tbody>
        <tr><th>Description</th><td>${RACE_TYPES[typeSelect.value].description}</td></tr>
        <tr><th>Traits</th><td>${RACE_TYPES[typeSelect.value].traits}</td></tr>
        <tr><th>GAIA Energy Points</th><td>+${RACE_TYPES[typeSelect.value].energy}</td></tr>
        <tr><th>GAIA Life Points</th><td>+${RACE_TYPES[typeSelect.value].life}</td></tr>
        <tr><th>GAIA Offense Points</th><td>+${RACE_TYPES[typeSelect.value].offense}</td></tr>
        <tr><th>GAIA Defense Points</th><td>+${RACE_TYPES[typeSelect.value].defense}</td></tr>
        <tr><th>GAIA Skill Points</th><td>+${RACE_TYPES[typeSelect.value].skill}</td></tr>
        <tr><th>GAIA Special Points</th><td>+${RACE_TYPES[typeSelect.value].special}</td></tr>
      </tbody>
    </table>
    <h3>Ability Quality Distribution</h3>
    <ol class="quality-list">${qualities.map(({ ability, quality, range }) => `<li><span>${ability}</span><strong>${quality}</strong><em>${range}</em></li>`).join('')}</ol>
    <h3>Race Core 4</h3>
    <div class="stat-grid compact">
      <div><strong>Energy</strong><span>+${raceCore.energy}</span></div><div><strong>Life</strong><span>+${raceCore.life}</span></div>
      <div><strong>Offense</strong><span>+${raceCore.offense}</span></div><div><strong>Defense</strong><span>+${raceCore.defense}</span></div>
      <div><strong>Skill</strong><span>+${raceCore.skill}</span></div><div><strong>Special</strong><span>+${raceCore.special}</span></div>
      <div><strong>Challenge</strong><span>${raceCore.challenge}</span></div><div><strong>Surge</strong><span>${raceCore.surge}</span></div>
    </div>
  `;
}

addOptions(classSelect, GAIA_CLASSES.map(({ name }) => name));
addOptions(typeSelect, Object.keys(RACE_TYPES));
addOptions(sizeSelect, Object.keys(RACE_SIZES));
typeSelect.value = 'Humanoid';
sizeSelect.value = 'Medium';
renderAbilities();
renderSummary();

classSelect.addEventListener('change', () => { renderAbilities(); renderSummary(); });
abilityOptions.addEventListener('change', (event) => { enforceSuperbLimit(event); renderSummary(); });
form.addEventListener('input', renderSummary);
