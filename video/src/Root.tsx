import { Composition } from "remotion";
import { CustomRolesLoop } from "./custom-roles/CustomRolesLoop";
import { DURATION, FPS, VIEWPORT } from "./custom-roles/timeline";

export const RemotionRoot = () => {
  return (
    <Composition
      id="CustomRolesLoop"
      component={CustomRolesLoop}
      durationInFrames={DURATION}
      fps={FPS}
      width={VIEWPORT.width}
      height={VIEWPORT.height}
    />
  );
};
