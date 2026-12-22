import type { DemoKind } from "@/content/build";
import LoyaltyDemo from "./loyalty";
import ShopDemo from "./shop";
import ShopLoyaltyDemo from "./shop-loyalty";
import ProfileDemo from "./profile";
import CustomDemo from "./custom";
import Stage from "./stage";

const LABELS: Record<DemoKind, string> = {
  loyalty: "Loyalty app demo",
  ecommerce: "Online store demo",
  "ecommerce-loyalty": "Store and loyalty demo",
  "company-profile": "Brand website demo",
  custom: "Examples of what I can build",
};

/** The interactive demo for a service page, in a stage that fits it to a
 *  phone screen. Every brand and number in the demos is made up; nothing is
 *  sent anywhere or saved. */
export default function Demo({ kind }: { kind: DemoKind }) {
  return (
    <Stage label={LABELS[kind]} guide={kind === "loyalty" || kind === "ecommerce-loyalty"}>
      <Pick kind={kind} />
    </Stage>
  );
}

function Pick({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case "loyalty":
      return <LoyaltyDemo />;
    case "ecommerce":
      return <ShopDemo />;
    case "ecommerce-loyalty":
      return <ShopLoyaltyDemo />;
    case "company-profile":
      return <ProfileDemo />;
    case "custom":
      return <CustomDemo />;
  }
}
