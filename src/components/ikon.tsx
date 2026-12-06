import {
  BadgeCheck, Bell, Building2, Bus, Camera, CarFront, FileCheck2, GraduationCap, PhoneCall, Route, Satellite,
  ShieldCheck, Snowflake, Timer, Usb, Users, Wifi, Wrench, type LucideProps,
} from "lucide-react";
import type { IkonAdi } from "@/lib/site";

const IKONLAR: Record<IkonAdi, React.ComponentType<LucideProps>> = {
  users: Users, school: GraduationCap, car: CarFront, building: Building2, satellite: Satellite, shield: ShieldCheck,
  badge: BadgeCheck, clock: Timer, camera: Camera, wrench: Wrench, phone: PhoneCall, bell: Bell, route: Route,
  file: FileCheck2, snow: Snowflake, wifi: Wifi, belt: ShieldCheck, usb: Usb,
};

export function Ikon({ ad, ...p }: { ad: IkonAdi } & LucideProps) {
  const I = IKONLAR[ad] ?? Bus;
  return <I aria-hidden="true" strokeWidth={1.8} {...p} />;
}
