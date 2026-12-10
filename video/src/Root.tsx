import { Composition } from "remotion";
import { CustomRolesLoop } from "./custom-roles/CustomRolesLoop";
import * as customRoles from "./custom-roles/timeline";
import { PredefinedRolesLoop } from "./predefined-roles/PredefinedRolesLoop";
import * as predefinedRoles from "./predefined-roles/timeline";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="CustomRolesLoop"
        component={CustomRolesLoop}
        durationInFrames={customRoles.DURATION}
        fps={customRoles.FPS}
        width={customRoles.VIEWPORT.width}
        height={customRoles.VIEWPORT.height}
      />
      <Composition
        id="PredefinedRolesLoop"
        component={PredefinedRolesLoop}
        durationInFrames={predefinedRoles.DURATION}
        fps={predefinedRoles.FPS}
        width={predefinedRoles.VIEWPORT.width}
        height={predefinedRoles.VIEWPORT.height}
      />
    </>
  );
};
