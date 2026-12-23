import Image from "next/image";
import type { ReactNode } from "react";
import { Check, Search, UsersPlus } from "@/components/icons";
import { people, ROOM_COUNT, type Person } from "@/lib/people";

/* App screens shown inside PhoneFrame. One visual language for the whole site. */

const aiko = people.find((p) => p.name === "Aiko Tanaka")!;
const kevin = people.find((p) => p.name === "Kevin Park")!;

function AppBar({ title, count }: { title?: string; count?: number }) {
  return (
    <div className="flex items-center justify-between px-[18px] pb-3 pt-2">
      {title ? (
        <span className="font-display text-[15px] font-bold tracking-[-0.01em]">{title}</span>
      ) : (
        <Image
          src="/assets/liveconnect_clr_drk.svg"
          alt=""
          width={96}
          height={18}
          style={{ height: 18, width: "auto" }}
        />
      )}
      {count !== undefined && (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-bold tabular-nums">
          <span className="h-[7px] w-[7px] rounded-full bg-[var(--brand)]" />
          {count} here
        </span>
      )}
    </div>
  );
}

function SearchBar({ value }: { value?: string }) {
  return (
    <div className="mx-[18px] flex h-[40px] flex-none items-center gap-2 rounded-[12px] bg-cream px-3 text-[13px]">
      <Search size={15} className="text-muted" />
      {value ? (
        <span className="font-semibold">{value}</span>
      ) : (
        <span className="text-muted">Name, company or role</span>
      )}
    </div>
  );
}

function PersonRow({ p }: { p: Person }) {
  return (
    <div className="flex items-center gap-2.5 py-[9px]">
      <Image
        src={p.face}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 flex-none rounded-full bg-cream-2 object-cover"
      />
      <div className="min-w-0 flex-1 leading-[1.3]">
        <div className="truncate text-[13.5px] font-bold">{p.name}</div>
        <div className="truncate text-[11.5px] text-muted">
          {p.role}, {p.company}
        </div>
      </div>
      <span className="flex h-[30px] w-[30px] flex-none items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)]">
        <UsersPlus size={14} strokeWidth={2.4} />
      </span>
    </div>
  );
}

/** Live directory. Rows animate in as `list` grows from the front. */
export function RoomScreen({
  list = people,
  count = ROOM_COUNT,
  title,
  query,
}: {
  list?: Person[];
  count?: number;
  title?: string;
  query?: string;
}) {
  return (
    <>
      <AppBar title={title} count={count} />
      <SearchBar value={query} />
      <div className="relative mt-2 min-h-0 flex-1 overflow-hidden px-[18px]">
        {list.map((p) => (
          <div key={p.name} className="row-in">
            <div className="border-b border-cream-2">
              <PersonRow p={p} />
            </div>
          </div>
        ))}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-paper to-transparent" />
      </div>
    </>
  );
}

/* 21x21 QR-style pattern: three finder squares plus a deterministic fill. */
const QR = Array.from({ length: 21 * 21 }, (_, i) => {
  const x = i % 21;
  const y = Math.floor(i / 21);
  const inFinder = (fx: number, fy: number) => {
    const dx = x - fx;
    const dy = y - fy;
    if (dx < -1 || dy < -1 || dx > 7 || dy > 7) return null;
    if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return false;
    const ring = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
    return ring !== 2;
  };
  const f = inFinder(0, 0) ?? inFinder(14, 0) ?? inFinder(0, 14);
  return f ?? (x * 7 + y * 13 + x * y * 3) % 5 < 2;
});

export function CheckInScreen() {
  return (
    <>
      <AppBar />
      <div className="flex flex-1 flex-col items-center px-[18px] pb-[22px] pt-5 text-center">
        <svg viewBox="0 0 21 21" className="h-[164px] w-[164px]" shapeRendering="crispEdges" aria-hidden="true">
          {QR.map((on, i) =>
            on ? <rect key={i} x={i % 21} y={Math.floor(i / 21)} width={1} height={1} fill="#1a1912" /> : null,
          )}
        </svg>
        <div className="mt-4 text-[12.5px] text-muted">Scan the code at the door</div>
        <div className="mt-auto w-full rounded-[20px] bg-charcoal px-5 py-6 text-cream">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand)] text-[var(--on-brand)]">
            <Check size={22} strokeWidth={3} />
          </span>
          <div className="mt-4 font-display text-[21px] tracking-[-0.02em]">You&apos;re checked in</div>
          <div className="mt-1.5 text-[12.5px] text-on-dark">{ROOM_COUNT} people are in the room</div>
        </div>
      </div>
    </>
  );
}

export function FindScreen() {
  return (
    <RoomScreen
      query="Marketing"
      list={people.filter((p) => p.industry === "Marketing")}
    />
  );
}

export function ConnectScreen() {
  return (
    <>
      <AppBar count={ROOM_COUNT} />
      <div className="flex flex-1 flex-col px-[18px] pb-[22px] pt-3 text-center">
        <Image
          src={kevin.face}
          alt=""
          width={104}
          height={104}
          className="mx-auto h-[104px] w-[104px] rounded-full bg-cream-2 object-cover"
        />
        <div className="mt-4 font-display text-[23px] tracking-[-0.02em]">{kevin.name}</div>
        <div className="mt-1.5 text-[12.5px] leading-[1.45] text-muted">
          {kevin.role}
          <br />
          {kevin.company}
        </div>
        <div className="mt-5 flex h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--brand)] text-[14px] font-bold text-[var(--on-brand)]">
          <UsersPlus size={16} strokeWidth={2.4} /> Connect
        </div>
        <div className="mt-2.5 flex h-[46px] items-center justify-center rounded-full border border-border text-[14px] font-bold">
          Save contact
        </div>
        <div className="mt-auto flex items-center gap-3 rounded-[16px] bg-cream px-4 py-3.5 text-left">
          <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-charcoal text-cream">
            <Check size={14} strokeWidth={3} />
          </span>
          <span className="text-[12.5px] font-semibold leading-[1.35]">Saved to your contacts</span>
        </div>
      </div>
    </>
  );
}

/* ---------- organizer takeovers: full screen, dark, undismissable ---------- */

function Takeover({ children }: { children: ReactNode }) {
  return (
    <div className="screen-in flex flex-1 flex-col items-center px-6 pb-8 pt-4 text-center">
      <div className="text-[11.5px] text-on-dark">
        Presented by <span className="font-bold text-cream">Your sponsor</span>
      </div>
      {children}
    </div>
  );
}

export function SpeakingScreen() {
  return (
    <Takeover>
      <div className="my-auto">
        <Image
          src={aiko.face}
          alt=""
          width={148}
          height={148}
          className="mx-auto h-[148px] w-[148px] rounded-full bg-cream object-cover ring-4 ring-[var(--brand)] ring-offset-4 ring-offset-charcoal"
        />
        <div className="mt-8 text-[13px] font-bold text-[var(--brand)]">Speaking now</div>
        <div className="mt-2 font-display text-[27px] leading-[1.1] tracking-[-0.02em]">{aiko.name}</div>
        <div className="mt-2 text-[13px] leading-[1.5] text-on-dark">
          {aiko.role}
          <br />
          {aiko.company}
        </div>
      </div>
    </Takeover>
  );
}

export function JoinScreen() {
  return (
    <Takeover>
      <div className="my-auto">
        <div className="font-display text-[33px] leading-[1.05] tracking-[-0.03em]">Join the room, all year round</div>
        <div className="mt-4 text-[13.5px] leading-[1.5] text-on-dark">
          Members only mixers and summits, every month.
        </div>
      </div>
      <div className="flex h-[50px] w-full items-center justify-center rounded-full bg-[var(--brand)] text-[15px] font-bold text-[var(--on-brand)]">
        Count me in
      </div>
    </Takeover>
  );
}
