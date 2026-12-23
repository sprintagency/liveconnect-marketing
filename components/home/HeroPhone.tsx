"use client";

import { useEffect, useState } from "react";
import PhoneFrame from "@/components/device/PhoneFrame";
import { RoomScreen } from "@/components/device/screens";
import { people, ROOM_COUNT } from "@/lib/people";

const START = 3;

/** The room fills up as you watch: people check in one by one, then it settles. */
export default function HeroPhone({ className }: { className?: string }) {
  const [inRoom, setInRoom] = useState(START);

  useEffect(() => {
    if (inRoom >= people.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(
      () => setInRoom(reduce ? people.length : inRoom + 1),
      reduce ? 0 : 1500,
    );
    return () => clearTimeout(t);
  }, [inRoom]);

  return (
    <PhoneFrame className={className}>
      <RoomScreen
        list={people.slice(0, inRoom).reverse()}
        count={ROOM_COUNT - people.length + inRoom}
      />
    </PhoneFrame>
  );
}
