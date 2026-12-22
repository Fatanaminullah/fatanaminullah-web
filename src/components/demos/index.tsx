import type { DemoKind } from "@/content/build";
import LoyaltyDemo from "./loyalty";
import ShopDemo from "./shop";
import ShopLoyaltyDemo from "./shop-loyalty";
import ProfileDemo from "./profile";
import WorkflowDemo from "./workflow";

/** The interactive demo for a service page. Every brand and number in
 *  the demos is made up; nothing is sent anywhere or saved. */
export default function Demo({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case "loyalty":
      return <LoyaltyDemo />;
    case "ecommerce":
      return <ShopDemo />;
    case "ecommerce-loyalty":
      return <ShopLoyaltyDemo />;
    case "company-profile":
      return <ProfileDemo />;
    case "workflow":
      return <WorkflowDemo />;
  }
}
