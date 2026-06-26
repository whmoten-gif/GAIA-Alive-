#pragma once

#include "CoreMinimal.h"
#include "Kismet/BlueprintFunctionLibrary.h"
#include "GaiaCharacterCreationLibrary.generated.h"

USTRUCT(BlueprintType)
struct FGaiaClassRule
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    FName Name;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    int32 ClassNumber = 1;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    int32 EntryPercent = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    float EntryCostUsd = 0.0f;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    int32 StartingDucets = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    int32 Superb = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    int32 Good = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    int32 Average = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    int32 Bad = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Class")
    int32 Poor = 0;

    FGaiaClassRule() = default;

    FGaiaClassRule(FName InName, int32 InClassNumber, int32 InEntryPercent, float InEntryCostUsd, int32 InStartingDucets, int32 InSuperb, int32 InGood, int32 InAverage, int32 InBad, int32 InPoor)
        : Name(InName)
        , ClassNumber(InClassNumber)
        , EntryPercent(InEntryPercent)
        , EntryCostUsd(InEntryCostUsd)
        , StartingDucets(InStartingDucets)
        , Superb(InSuperb)
        , Good(InGood)
        , Average(InAverage)
        , Bad(InBad)
        , Poor(InPoor)
    {
    }
};

USTRUCT(BlueprintType)
struct FGaiaCreatureTypeRule
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    FName Name;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    FText Description;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    FText Traits;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 EnergyPoints = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 LifePoints = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 OffensePoints = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 DefensePoints = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 SkillPoints = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 SpecialPoints = 0;

    FGaiaCreatureTypeRule() = default;

    FGaiaCreatureTypeRule(FName InName, const FText& InDescription, const FText& InTraits, int32 InEnergyPoints, int32 InLifePoints, int32 InOffensePoints, int32 InDefensePoints, int32 InSkillPoints, int32 InSpecialPoints)
        : Name(InName)
        , Description(InDescription)
        , Traits(InTraits)
        , EnergyPoints(InEnergyPoints)
        , LifePoints(InLifePoints)
        , OffensePoints(InOffensePoints)
        , DefensePoints(InDefensePoints)
        , SkillPoints(InSkillPoints)
        , SpecialPoints(InSpecialPoints)
    {
    }
};

USTRUCT(BlueprintType)
struct FGaiaRaceSizeRule
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    FName Name;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 DefensePerLevel = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 OffensePerLevel = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 Challenge = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 Surge = 0;

    FGaiaRaceSizeRule() = default;

    FGaiaRaceSizeRule(FName InName, int32 InDefensePerLevel, int32 InOffensePerLevel, int32 InChallenge, int32 InSurge)
        : Name(InName)
        , DefensePerLevel(InDefensePerLevel)
        , OffensePerLevel(InOffensePerLevel)
        , Challenge(InChallenge)
        , Surge(InSurge)
    {
    }
};

USTRUCT(BlueprintType)
struct FGaiaRaceCore
{
    GENERATED_BODY()

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 EnergyPoints = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 LifePoints = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 OffensePointsTotal = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 DefensePointsTotal = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 SkillPoints = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 SpecialPoints = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 Challenge = 0;

    UPROPERTY(BlueprintReadOnly, Category = "GAIA|Race")
    int32 Surge = 0;
};

UCLASS()
class GAIAALIVE_API UGaiaCharacterCreationLibrary : public UBlueprintFunctionLibrary
{
    GENERATED_BODY()

public:
    UFUNCTION(BlueprintPure, Category = "GAIA|Character Creation")
    static TArray<FGaiaClassRule> GetGaiaClassRules();

    UFUNCTION(BlueprintPure, Category = "GAIA|Character Creation")
    static TArray<FGaiaCreatureTypeRule> GetGaiaCreatureTypeRules();

    UFUNCTION(BlueprintPure, Category = "GAIA|Character Creation")
    static TArray<FGaiaRaceSizeRule> GetGaiaRaceSizeRules();

    UFUNCTION(BlueprintPure, Category = "GAIA|Character Creation")
    static bool BuildRaceCore(FName CreatureType, FName RaceSize, FGaiaRaceCore& RaceCore);
};
