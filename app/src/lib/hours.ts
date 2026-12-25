import { shop } from "../data/shop";

export type OpenState = { open: boolean; label: string; detail: string };

function istParts(now = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const [h, m] = fmt.format(now).split(":").map(Number);
  return { h, m, minutes: h * 60 + m };
}

function clock(hour: number) {
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}${hour < 12 ? "am" : "pm"}`;
}

export function openState(now = new Date()): OpenState {
  const { minutes } = istParts(now);
  const opens = shop.openHour * 60;
  const closes = shop.closeHour * 60;
  if (minutes >= opens && minutes < closes) {
    return { open: true, label: "Open now", detail: `Closes at ${clock(shop.closeHour)}` };
  }
  if (minutes < opens) {
    return { open: false, label: "Closed", detail: `Opens at ${clock(shop.openHour)}` };
  }
  return { open: false, label: "Closed", detail: `Opens at ${clock(shop.openHour)} tomorrow` };
}
