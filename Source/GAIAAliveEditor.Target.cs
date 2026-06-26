using UnrealBuildTool;
using System.Collections.Generic;

public class GAIAAliveEditorTarget : TargetRules
{
    public GAIAAliveEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.V2;
        IncludeOrderVersion = EngineIncludeOrderVersion.Unreal5_2;
        ExtraModuleNames.Add("GAIAAlive");
    }
}
