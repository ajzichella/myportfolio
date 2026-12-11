import { Composition } from "remotion";
import { CheckoutLoop } from "./checkout/CheckoutLoop";
import * as checkout from "./checkout/timeline";
import { CustomRolesLoop } from "./custom-roles/CustomRolesLoop";
import * as customRoles from "./custom-roles/timeline";
import { DDoSLoop } from "./ddos-protection/DDoSLoop";
import * as ddos from "./ddos-protection/timeline";
import { KafkaLoop } from "./kafka/KafkaLoop";
import * as kafka from "./kafka/timeline";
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
      <Composition
        id="DDoSLoop"
        component={DDoSLoop}
        durationInFrames={ddos.DURATION}
        fps={ddos.FPS}
        width={ddos.VIEWPORT.width}
        height={ddos.VIEWPORT.height}
      />
      <Composition
        id="CheckoutLoop"
        component={CheckoutLoop}
        durationInFrames={checkout.DURATION}
        fps={checkout.FPS}
        width={checkout.VIEWPORT.width}
        height={checkout.VIEWPORT.height}
      />
      <Composition
        id="KafkaLoop"
        component={KafkaLoop}
        durationInFrames={kafka.DURATION}
        fps={kafka.FPS}
        width={kafka.VIEWPORT.width}
        height={kafka.VIEWPORT.height}
      />
    </>
  );
};
