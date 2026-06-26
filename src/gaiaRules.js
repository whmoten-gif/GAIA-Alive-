export const ABILITIES = [
  'Might', 'Agility', 'Endurance', 'Focus', 'Insight', 'Charm',
  'Craft', 'Survival', 'Lore', 'Stealth', 'Command', 'Spirit'
];

export const QUALITY_RANGES = {
  Superb: '79–65%',
  Good: '64–50%',
  Average: '49–35%',
  Bad: '34–20%',
  Poor: '19–5%'
};

export const GAIA_CLASSES = [
  { name: 'Elite', classNumber: 5, entryPercent: 7, entryCost: 89.99, ducats: 8999, distribution: { Superb: 5, Good: 6, Average: 1, Bad: 0, Poor: 0 } },
  { name: 'Upper', classNumber: 4, entryPercent: 11, entryCost: 29.99, ducats: 2999, distribution: { Superb: 4, Good: 5, Average: 3, Bad: 0, Poor: 0 } },
  { name: 'Middle', classNumber: 3, entryPercent: 17, entryCost: 19.99, ducats: 1999, distribution: { Superb: 3, Good: 4, Average: 5, Bad: 0, Poor: 0 } },
  { name: 'Lower', classNumber: 2, entryPercent: 26, entryCost: 4.99, ducats: 499, distribution: { Superb: 2, Good: 3, Average: 4, Bad: 3, Poor: 0 } },
  { name: 'Peasant', classNumber: 1, entryPercent: 39, entryCost: 0, ducats: 0, distribution: { Superb: 1, Good: 2, Average: 3, Bad: 4, Poor: 2 } }
];

function typeRule(description, traits, energy, life, offense, defense, skill, special) {
  return { description, traits, energy, life, offense, defense, skill, special };
}

export const RACE_TYPES = {
  Aberration: typeRule(
    'An aberration has a bizarre anatomy, strange abilities, an alien mindset, or any combination of the three.',
    'Darkvision out to 60 feet. Proficient with its natural weapons. Proficient with any weapons mentioned in its entry.',
    3, 3, 2, 2, 1, 4
  ),
  Animal: typeRule(
    'An animal is a living, nonhuman creature, usually with no magical abilities and no innate capacity for language or culture.',
    'Intelligence score of 1 or 2. Low-light vision. Proficient with natural weapons only. Proficient with no armor unless trained for war. Animals breathe, eat, and sleep.',
    3, 3, 2, 3, 1, 4
  ),
  Construct: typeRule(
    'A construct is an animated object or artificially created creature. Constructs are not alive.',
    'No Constitution score. Low-light vision. Darkvision out to 60 feet. Immunity to all mind-affecting effects. Immunity to poison, sleep effects, paralysis, stunning, disease, death effects, and necromancy effects. Not subject to critical hits, nonlethal damage, ability damage, ability drain, fatigue, exhaustion, or energy drain. Cannot heal damage naturally. Not at risk of death from massive damage. Immediate destruction at 0 hit points or less. Cannot be raised or resurrected. Because it was never alive, a construct cannot be reincarnated. Proficient with its natural weapons only unless generally humanoid in form, in which case it may be proficient with weapons mentioned in its entry. Proficient with no armor. Constructs do not eat, sleep, or breathe.',
    2, 4, 2, 1, 1, 4
  ),
  Dragon: typeRule(
    'A dragon is a reptilian creature, usually winged, with magical or unusual abilities.',
    'Darkvision out to 60 feet. Low-light vision. Immunity to magic sleep effects and paralysis effects. Proficient with natural weapons only unless humanoid in form. Dragons breathe, eat, and sleep.',
    1, 5, 3, 4, 3, 2
  ),
  Elemental: typeRule(
    'An elemental is a being composed of one of the classical elements: air, earth, fire, or water.',
    'Darkvision out to 60 feet. Immunity to poison, sleep effects, paralysis, and stunning. Not subject to critical hits or flanking. Unlike most other living creatures, an elemental does not have a dual nature; its soul and body form one unit. When an elemental is slain, no soul is set loose. Proficient with natural weapons only. Proficient with no armor. Elementals do not eat, sleep, or breathe.',
    3, 3, 2, 2, 1, 4
  ),
  Fey: typeRule(
    'A fey is a creature with supernatural abilities and connections to nature or to some other force or place. Fey are usually human-shaped.',
    'Low-light vision. Proficient with all simple weapons and any weapons mentioned in its entry. Proficient with whatever type of armor is mentioned in its entry. Fey breathe, eat, and sleep.',
    4, 2, 1, 3, 3, 2
  ),
  Giant: typeRule(
    'A giant is a humanoid-shaped creature of great strength, usually of at least Large size.',
    'Low-light vision. Proficient with all simple and martial weapons, and with any natural weapons. Proficient with whatever armor is mentioned in the entry. Giants breathe, eat, and sleep.',
    3, 3, 2, 2, 1, 4
  ),
  Humanoid: typeRule(
    'A humanoid usually has two arms, two legs, and one head, or a humanlike torso, arms, and a head. Humanoids have few or no extraordinary or supernatural abilities, but most can speak and usually have well-developed societies.',
    'Proficient with all simple weapons, or with any weapons mentioned in its entry. Proficient with whatever armor is mentioned in its entry, as well as all lighter types. Humanoids breathe, eat, and sleep.',
    3, 3, 2, 2, 1, 4
  ),
  'Magical Beast': typeRule(
    'Magical beasts are similar to animals but can have Intelligence scores higher than 2. Magical beasts usually have supernatural or extraordinary abilities, but sometimes are merely bizarre in appearance or habits.',
    'Darkvision out to 60 feet. Low-light vision. Proficient with natural weapons only. Proficient with no armor. Magical beasts breathe, eat, and sleep.',
    2, 4, 3, 3, 1, 4
  ),
  'Monstrous Humanoid': typeRule('A humanoid-shaped creature with monstrous anatomy or innate combat traits.', 'Frequently combines tool use with natural weapons or unusual senses.', 3, 3, 3, 3, 1, 4),
  Ooze: typeRule('An amorphous or fluid-bodied creature with simple but dangerous biology.', 'Often defined by unusual movement, senses, and body structure.', 2, 4, 2, 1, 1, 4),
  Outsider: typeRule('A creature whose nature is tied to planes, spirits, or cosmic forces.', 'Possesses strong defenses, skills, and metaphysical identity.', 3, 3, 3, 4, 4, 1),
  Plant: typeRule('A living plant creature or botanical being with creature-like agency.', 'Often resilient and shaped by rooted or natural defenses.', 3, 3, 2, 2, 1, 4),
  Undead: typeRule('A once-living or death-bound creature animated by unnatural force.', 'Trades living energy for endurance, dread qualities, and unusual resilience.', 1, 5, 1, 2, 2, 3),
  Vermin: typeRule('An insect-like, arachnid-like, or other simple invertebrate creature.', 'Often instinctive, numerous, and physically specialized.', 3, 3, 2, 2, 1, 4)
};

export const RACE_SIZES = {
  Fine: { defensePerLevel: 9, offensePerLevel: 1, challenge: 1, surge: 9 },
  Diminutive: { defensePerLevel: 8, offensePerLevel: 2, challenge: 2, surge: 8 },
  Tiny: { defensePerLevel: 7, offensePerLevel: 3, challenge: 3, surge: 7 },
  Small: { defensePerLevel: 6, offensePerLevel: 4, challenge: 4, surge: 6 },
  Medium: { defensePerLevel: 5, offensePerLevel: 5, challenge: 5, surge: 5 },
  Large: { defensePerLevel: 4, offensePerLevel: 6, challenge: 6, surge: 4 },
  Huge: { defensePerLevel: 3, offensePerLevel: 7, challenge: 7, surge: 3 },
  Gargantuan: { defensePerLevel: 2, offensePerLevel: 8, challenge: 8, surge: 2 },
  Colossal: { defensePerLevel: 1, offensePerLevel: 9, challenge: 9, surge: 1 }
};

export function getClassRule(className) {
  return GAIA_CLASSES.find((rule) => rule.name === className) ?? GAIA_CLASSES[4];
}

export function buildRaceCore(typeName, sizeName) {
  const type = RACE_TYPES[typeName];
  const size = RACE_SIZES[sizeName];
  return {
    energy: type.energy,
    life: type.life,
    skill: type.skill,
    special: type.special,
    challenge: size.challenge,
    surge: size.surge,
    offense: type.offense + size.offensePerLevel,
    defense: type.defense + size.defensePerLevel,
    offensePerLevel: size.offensePerLevel,
    defensePerLevel: size.defensePerLevel
  };
}

export function assignAbilityQualities(classRule, superbAbilities) {
  const selected = superbAbilities.filter((ability, index, list) => ABILITIES.includes(ability) && list.indexOf(ability) === index);
  const superb = new Set(selected.slice(0, classRule.classNumber));
  for (const ability of ABILITIES) {
    if (superb.size >= classRule.classNumber) break;
    superb.add(ability);
  }

  const remaining = ABILITIES.filter((ability) => !superb.has(ability));
  const assignments = {};
  for (const ability of superb) assignments[ability] = 'Superb';
  for (const quality of ['Good', 'Average', 'Bad', 'Poor']) {
    for (let index = 0; index < classRule.distribution[quality]; index += 1) {
      const ability = remaining.shift();
      if (ability) assignments[ability] = quality;
    }
  }
  return ABILITIES.map((ability) => ({ ability, quality: assignments[ability], range: QUALITY_RANGES[assignments[ability]] }));
}
