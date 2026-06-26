import test from 'node:test';
import assert from 'node:assert/strict';
import { ABILITIES, GAIA_CLASSES, RACE_TYPES, RACE_SIZES, buildRaceCore, assignAbilityQualities } from '../src/gaiaRules.js';

test('GAIA class constants satisfy structural rules', () => {
  assert.equal(GAIA_CLASSES.length, 5);
  assert.equal(GAIA_CLASSES.reduce((sum, rule) => sum + rule.entryPercent, 0), 100);
  for (const rule of GAIA_CLASSES) {
    assert.equal(rule.distribution.Superb, rule.classNumber);
    assert.equal(Object.values(rule.distribution).reduce((sum, count) => sum + count, 0), 12);
  }
});

test('ability assignment preserves selected superb choices', () => {
  const qualities = assignAbilityQualities(GAIA_CLASSES[2], ['Might', 'Spirit', 'Lore']);
  assert.equal(qualities.length, ABILITIES.length);
  assert.equal(qualities.filter(({ quality }) => quality === 'Superb').length, 3);
  assert.deepEqual(qualities.filter(({ quality }) => quality === 'Superb').map(({ ability }) => ability), ['Might', 'Lore', 'Spirit']);
});

test('ability assignment fills missing superb slots so every ability has a quality', () => {
  const qualities = assignAbilityQualities(GAIA_CLASSES[0], ['Spirit']);
  assert.equal(qualities.filter(({ quality }) => quality === 'Superb').length, 5);
  assert.equal(qualities.filter(({ quality }) => quality).length, ABILITIES.length);
});

test('Aberration creature type follows the GAIA formatted rule table', () => {
  assert.deepEqual(RACE_TYPES.Aberration, {
    description: 'An aberration has a bizarre anatomy, strange abilities, an alien mindset, or any combination of the three.',
    traits: 'Darkvision out to 60 feet. Proficient with its natural weapons. Proficient with any weapons mentioned in its entry.',
    energy: 3,
    life: 3,
    offense: 2,
    defense: 2,
    skill: 1,
    special: 4
  });
});

test('Animal creature type follows the GAIA formatted rule table', () => {
  assert.deepEqual(RACE_TYPES.Animal, {
    description: 'An animal is a living, nonhuman creature, usually with no magical abilities and no innate capacity for language or culture.',
    traits: 'Intelligence score of 1 or 2. Low-light vision. Proficient with natural weapons only. Proficient with no armor unless trained for war. Animals breathe, eat, and sleep.',
    energy: 3,
    life: 3,
    offense: 2,
    defense: 3,
    skill: 1,
    special: 4
  });
});

test('Construct creature type follows the GAIA formatted rule table', () => {
  assert.deepEqual(RACE_TYPES.Construct, {
    description: 'A construct is an animated object or artificially created creature. Constructs are not alive.',
    traits: 'No Constitution score. Low-light vision. Darkvision out to 60 feet. Immunity to all mind-affecting effects. Immunity to poison, sleep effects, paralysis, stunning, disease, death effects, and necromancy effects. Not subject to critical hits, nonlethal damage, ability damage, ability drain, fatigue, exhaustion, or energy drain. Cannot heal damage naturally. Not at risk of death from massive damage. Immediate destruction at 0 hit points or less. Cannot be raised or resurrected. Because it was never alive, a construct cannot be reincarnated. Proficient with its natural weapons only unless generally humanoid in form, in which case it may be proficient with weapons mentioned in its entry. Proficient with no armor. Constructs do not eat, sleep, or breathe.',
    energy: 2,
    life: 4,
    offense: 2,
    defense: 1,
    skill: 1,
    special: 4
  });
});

test('Dragon creature type follows the GAIA formatted rule table', () => {
  assert.deepEqual(RACE_TYPES.Dragon, {
    description: 'A dragon is a reptilian creature, usually winged, with magical or unusual abilities.',
    traits: 'Darkvision out to 60 feet. Low-light vision. Immunity to magic sleep effects and paralysis effects. Proficient with natural weapons only unless humanoid in form. Dragons breathe, eat, and sleep.',
    energy: 1,
    life: 5,
    offense: 3,
    defense: 4,
    skill: 3,
    special: 2
  });
});

test('Elemental creature type follows the GAIA formatted rule table', () => {
  assert.deepEqual(RACE_TYPES.Elemental, {
    description: 'An elemental is a being composed of one of the classical elements: air, earth, fire, or water.',
    traits: 'Darkvision out to 60 feet. Immunity to poison, sleep effects, paralysis, and stunning. Not subject to critical hits or flanking. Unlike most other living creatures, an elemental does not have a dual nature; its soul and body form one unit. When an elemental is slain, no soul is set loose. Proficient with natural weapons only. Proficient with no armor. Elementals do not eat, sleep, or breathe.',
    energy: 3,
    life: 3,
    offense: 2,
    defense: 2,
    skill: 1,
    special: 4
  });
});

test('Fey creature type follows the GAIA formatted rule table', () => {
  assert.deepEqual(RACE_TYPES.Fey, {
    description: 'A fey is a creature with supernatural abilities and connections to nature or to some other force or place. Fey are usually human-shaped.',
    traits: 'Low-light vision. Proficient with all simple weapons and any weapons mentioned in its entry. Proficient with whatever type of armor is mentioned in its entry. Fey breathe, eat, and sleep.',
    energy: 4,
    life: 2,
    offense: 1,
    defense: 3,
    skill: 3,
    special: 2
  });
});

test('Giant creature type follows the GAIA formatted rule table', () => {
  assert.deepEqual(RACE_TYPES.Giant, {
    description: 'A giant is a humanoid-shaped creature of great strength, usually of at least Large size.',
    traits: 'Low-light vision. Proficient with all simple and martial weapons, and with any natural weapons. Proficient with whatever armor is mentioned in the entry. Giants breathe, eat, and sleep.',
    energy: 3,
    life: 3,
    offense: 2,
    defense: 2,
    skill: 1,
    special: 4
  });
});

test('Humanoid creature type follows the GAIA formatted rule table', () => {
  assert.deepEqual(RACE_TYPES.Humanoid, {
    description: 'A humanoid usually has two arms, two legs, and one head, or a humanlike torso, arms, and a head. Humanoids have few or no extraordinary or supernatural abilities, but most can speak and usually have well-developed societies.',
    traits: 'Proficient with all simple weapons, or with any weapons mentioned in its entry. Proficient with whatever armor is mentioned in its entry, as well as all lighter types. Humanoids breathe, eat, and sleep.',
    energy: 3,
    life: 3,
    offense: 2,
    defense: 2,
    skill: 1,
    special: 4
  });
});

test('Magical Beast creature type follows the GAIA formatted rule table', () => {
  assert.deepEqual(RACE_TYPES['Magical Beast'], {
    description: 'Magical beasts are similar to animals but can have Intelligence scores higher than 2. Magical beasts usually have supernatural or extraordinary abilities, but sometimes are merely bizarre in appearance or habits.',
    traits: 'Darkvision out to 60 feet. Low-light vision. Proficient with natural weapons only. Proficient with no armor. Magical beasts breathe, eat, and sleep.',
    energy: 2,
    life: 4,
    offense: 3,
    defense: 3,
    skill: 1,
    special: 4
  });
});

test('race core combines type gains with size combat scaling', () => {
  assert.ok(RACE_TYPES.Humanoid);
  assert.ok(RACE_SIZES.Medium);
  assert.deepEqual(buildRaceCore('Humanoid', 'Medium'), {
    energy: 3, life: 3, skill: 1, special: 4, challenge: 5, surge: 5,
    offense: 7, defense: 7, offensePerLevel: 5, defensePerLevel: 5
  });
});
