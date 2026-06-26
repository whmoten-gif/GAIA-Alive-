#include "GaiaCharacterCreationLibrary.h"

#define GAIA_TEXT(TextLiteral) FText::FromString(TEXT(TextLiteral))

TArray<FGaiaClassRule> UGaiaCharacterCreationLibrary::GetGaiaClassRules()
{
    return {
        {TEXT("Elite"), 5, 7, 89.99f, 8999, 5, 6, 1, 0, 0},
        {TEXT("Upper"), 4, 11, 29.99f, 2999, 4, 5, 3, 0, 0},
        {TEXT("Middle"), 3, 17, 19.99f, 1999, 3, 4, 5, 0, 0},
        {TEXT("Lower"), 2, 26, 4.99f, 499, 2, 3, 4, 3, 0},
        {TEXT("Peasant"), 1, 39, 0.0f, 0, 1, 2, 3, 4, 2}
    };
}

TArray<FGaiaCreatureTypeRule> UGaiaCharacterCreationLibrary::GetGaiaCreatureTypeRules()
{
    return {
        {TEXT("Aberration"), GAIA_TEXT("An aberration has a bizarre anatomy, strange abilities, an alien mindset, or any combination of the three."), GAIA_TEXT("Darkvision out to 60 feet. Proficient with its natural weapons. Proficient with any weapons mentioned in its entry."), 3, 3, 2, 2, 1, 4},
        {TEXT("Animal"), GAIA_TEXT("An animal is a living, nonhuman creature, usually with no magical abilities and no innate capacity for language or culture."), GAIA_TEXT("Intelligence score of 1 or 2. Low-light vision. Proficient with natural weapons only. Proficient with no armor unless trained for war. Animals breathe, eat, and sleep."), 3, 3, 2, 3, 1, 4},
        {TEXT("Construct"), GAIA_TEXT("A construct is an animated object or artificially created creature. Constructs are not alive."), GAIA_TEXT("No Constitution score. Low-light vision. Darkvision out to 60 feet. Immunity to all mind-affecting effects. Immunity to poison, sleep effects, paralysis, stunning, disease, death effects, and necromancy effects. Not subject to critical hits, nonlethal damage, ability damage, ability drain, fatigue, exhaustion, or energy drain. Cannot heal damage naturally. Not at risk of death from massive damage. Immediate destruction at 0 hit points or less. Cannot be raised or resurrected. Because it was never alive, a construct cannot be reincarnated. Proficient with its natural weapons only unless generally humanoid in form, in which case it may be proficient with weapons mentioned in its entry. Proficient with no armor. Constructs do not eat, sleep, or breathe."), 2, 4, 2, 1, 1, 4},
        {TEXT("Dragon"), GAIA_TEXT("A dragon is a reptilian creature, usually winged, with magical or unusual abilities."), GAIA_TEXT("Darkvision out to 60 feet. Low-light vision. Immunity to magic sleep effects and paralysis effects. Proficient with natural weapons only unless humanoid in form. Dragons breathe, eat, and sleep."), 1, 5, 3, 4, 3, 2},
        {TEXT("Elemental"), GAIA_TEXT("An elemental is a being composed of one of the classical elements: air, earth, fire, or water."), GAIA_TEXT("Darkvision out to 60 feet. Immunity to poison, sleep effects, paralysis, and stunning. Not subject to critical hits or flanking. Unlike most other living creatures, an elemental does not have a dual nature; its soul and body form one unit. When an elemental is slain, no soul is set loose. Proficient with natural weapons only. Proficient with no armor. Elementals do not eat, sleep, or breathe."), 3, 3, 2, 2, 1, 4},
        {TEXT("Fey"), GAIA_TEXT("A fey is a creature with supernatural abilities and connections to nature or to some other force or place. Fey are usually human-shaped."), GAIA_TEXT("Low-light vision. Proficient with all simple weapons and any weapons mentioned in its entry. Proficient with whatever type of armor is mentioned in its entry. Fey breathe, eat, and sleep."), 4, 2, 1, 3, 3, 2},
        {TEXT("Giant"), GAIA_TEXT("A giant is a humanoid-shaped creature of great strength, usually of at least Large size."), GAIA_TEXT("Low-light vision. Proficient with all simple and martial weapons, and with any natural weapons. Proficient with whatever armor is mentioned in the entry. Giants breathe, eat, and sleep."), 3, 3, 2, 2, 1, 4},
        {TEXT("Humanoid"), GAIA_TEXT("A humanoid usually has two arms, two legs, and one head, or a humanlike torso, arms, and a head. Humanoids have few or no extraordinary or supernatural abilities, but most can speak and usually have well-developed societies."), GAIA_TEXT("Proficient with all simple weapons, or with any weapons mentioned in its entry. Proficient with whatever armor is mentioned in its entry, as well as all lighter types. Humanoids breathe, eat, and sleep."), 3, 3, 2, 2, 1, 4},
        {TEXT("Magical Beast"), GAIA_TEXT("Magical beasts are similar to animals but can have Intelligence scores higher than 2. Magical beasts usually have supernatural or extraordinary abilities, but sometimes are merely bizarre in appearance or habits."), GAIA_TEXT("Darkvision out to 60 feet. Low-light vision. Proficient with natural weapons only. Proficient with no armor. Magical beasts breathe, eat, and sleep."), 2, 4, 3, 3, 1, 4},
        {TEXT("Monstrous Humanoid"), GAIA_TEXT("A humanoid-shaped creature with monstrous anatomy or innate combat traits."), GAIA_TEXT("Frequently combines tool use with natural weapons or unusual senses."), 3, 3, 3, 3, 1, 4},
        {TEXT("Ooze"), GAIA_TEXT("An amorphous or fluid-bodied creature with simple but dangerous biology."), GAIA_TEXT("Often defined by unusual movement, senses, and body structure."), 2, 4, 2, 1, 1, 4},
        {TEXT("Outsider"), GAIA_TEXT("A creature whose nature is tied to planes, spirits, or cosmic forces."), GAIA_TEXT("Possesses strong defenses, skills, and metaphysical identity."), 3, 3, 3, 4, 4, 1},
        {TEXT("Plant"), GAIA_TEXT("A living plant creature or botanical being with creature-like agency."), GAIA_TEXT("Often resilient and shaped by rooted or natural defenses."), 3, 3, 2, 2, 1, 4},
        {TEXT("Undead"), GAIA_TEXT("A once-living or death-bound creature animated by unnatural force."), GAIA_TEXT("Trades living energy for endurance, dread qualities, and unusual resilience."), 1, 5, 1, 2, 2, 3},
        {TEXT("Vermin"), GAIA_TEXT("An insect-like, arachnid-like, or other simple invertebrate creature."), GAIA_TEXT("Often instinctive, numerous, and physically specialized."), 3, 3, 2, 2, 1, 4}
    };
}

TArray<FGaiaRaceSizeRule> UGaiaCharacterCreationLibrary::GetGaiaRaceSizeRules()
{
    return {
        {TEXT("Fine"), 9, 1, 1, 9},
        {TEXT("Diminutive"), 8, 2, 2, 8},
        {TEXT("Tiny"), 7, 3, 3, 7},
        {TEXT("Small"), 6, 4, 4, 6},
        {TEXT("Medium"), 5, 5, 5, 5},
        {TEXT("Large"), 4, 6, 6, 4},
        {TEXT("Huge"), 3, 7, 7, 3},
        {TEXT("Gargantuan"), 2, 8, 8, 2},
        {TEXT("Colossal"), 1, 9, 9, 1}
    };
}

bool UGaiaCharacterCreationLibrary::BuildRaceCore(FName CreatureType, FName RaceSize, FGaiaRaceCore& RaceCore)
{
    const FGaiaCreatureTypeRule* TypeRule = GetGaiaCreatureTypeRules().FindByPredicate([CreatureType](const FGaiaCreatureTypeRule& Rule)
    {
        return Rule.Name == CreatureType;
    });

    const FGaiaRaceSizeRule* SizeRule = GetGaiaRaceSizeRules().FindByPredicate([RaceSize](const FGaiaRaceSizeRule& Rule)
    {
        return Rule.Name == RaceSize;
    });

    if (TypeRule == nullptr || SizeRule == nullptr)
    {
        RaceCore = FGaiaRaceCore{};
        return false;
    }

    RaceCore.EnergyPoints = TypeRule->EnergyPoints;
    RaceCore.LifePoints = TypeRule->LifePoints;
    RaceCore.OffensePointsTotal = TypeRule->OffensePoints + SizeRule->OffensePerLevel;
    RaceCore.DefensePointsTotal = TypeRule->DefensePoints + SizeRule->DefensePerLevel;
    RaceCore.SkillPoints = TypeRule->SkillPoints;
    RaceCore.SpecialPoints = TypeRule->SpecialPoints;
    RaceCore.Challenge = SizeRule->Challenge;
    RaceCore.Surge = SizeRule->Surge;

    return true;
}

#undef GAIA_TEXT
