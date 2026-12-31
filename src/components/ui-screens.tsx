import Image from "next/image";
import { Search, ShoppingBasket } from "lucide-react";
import greens from "@/images/greens.webp";

export type ScreenKind = "shop" | "chat" | "rows" | "plans" | "route";

/** Small sample screens drawn in HTML. Decorative: always inside aria-hidden. */
export function Screen({ kind }: { kind: ScreenKind }) {
  if (kind === "shop")
    return (
      <div className="ui ui-shop">
        <div className="ui-bar">
          <b>Keerai</b>
          <Search />
          <ShoppingBasket />
        </div>
        {[
          ["Drumstick leaves", "₹30", "12% 12%"],
          ["Coriander", "₹15", "14% 82%"],
          ["Green chillies", "₹20", "48% 42%"],
        ].map(([name, price, origin]) => (
          <div key={name} className="ui-item">
            <span className="ui-thumb">
              <Image
                src={greens}
                alt=""
                fill
                quality={60}
                sizes="180px"
                style={{ transformOrigin: origin }}
              />
            </span>
            <span>
              {name}
              <b>{price}</b>
            </span>
          </div>
        ))}
        <p className="ui-pay">Pay ₹65</p>
      </div>
    );
  if (kind === "chat")
    return (
      <div className="ui ui-chat">
        <b>Assistant</b>
        <p>Any drumstick leaves today?</p>
        <p className="out">Yes, 14 bunches. Add one to your 7 am delivery?</p>
        <p>Two please</p>
        <p className="out">Added. See you at 7.</p>
      </div>
    );
  if (kind === "rows")
    return (
      <div className="ui ui-rows">
        <b>Yard map</b>
        <div className="ui-map">
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
        <p>
          B-14 <span>Ready</span>
        </p>
        <p>
          C-02 <span>Loading</span>
        </p>
        <p>
          C-09 <span>At the gate</span>
        </p>
      </div>
    );
  if (kind === "plans")
    return (
      <div className="ui ui-plans">
        <b>Choose a plan</b>
        <p>
          Solo <span>1 seat</span>
        </p>
        <p className="on">
          Team <span>10 seats</span>
        </p>
        <p>
          Company <span>No limit</span>
        </p>
        <div className="ui-pay">Start free trial</div>
      </div>
    );
  return (
    <div className="ui ui-route">
      <span>Arriving in</span>
      <b>12 min</b>
      <svg viewBox="0 0 200 150">
        <path d="M20 20H90V75H150V130" />
        <circle cx="20" cy="20" r="8" />
        <circle cx="150" cy="130" r="12" className="end" />
      </svg>
      <p>
        Packed <span>6:40</span>
      </p>
      <p>
        On the way <span>Now</span>
      </p>
    </div>
  );
}
