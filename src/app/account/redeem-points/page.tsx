import { Metadata } from "next";
import AccountClient from "../AccountClient";

export const metadata: Metadata = {
  title: "My Redeem Points | Saraswatam",
  description: "View your earned loyalty reward points, balance and redeem them for shopping vouchers.",
};

export default function RedeemPointsPage() {
  return <AccountClient initialTab="redeem-points" />;
}

