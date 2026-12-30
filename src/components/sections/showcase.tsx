import Image from "next/image";
import { Bell, Search, ShoppingBasket } from "lucide-react";
import greens from "@/images/greens.webp";
import { Ticks } from "@/components/ticks";

const layers = [
  { id: "shop", label: "The shop" },
  { id: "app", label: "The app" },
  { id: "assistant", label: "The assistant" },
];

const products = [
  { name: "Drumstick leaves", price: "₹30", pos: "12% 12%" },
  { name: "Coriander", price: "₹15", pos: "14% 82%" },
  { name: "Green chillies", price: "₹20", pos: "48% 42%" },
];

/** Layered product mockup. Radio buttons bring a layer forward using CSS only. */
export function Showcase() {
  return (
    <section className="show" aria-labelledby="show-title">
      <div className="show-head">
        <h2 id="show-title">Look inside the greengrocer</h2>
        <fieldset className="show-pick">
          <legend>Bring a screen to the front</legend>
          {layers.map((layer, i) => (
            <label key={layer.id} className="chip">
              <input
                type="radio"
                name="layer"
                value={layer.id}
                defaultChecked={i === 0}
              />
              <span>{layer.label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <div
        className="stage"
        role="img"
        aria-label="Sample screens: an online shop selling fresh greens, a phone app tracking a delivery, and an assistant taking an order by chat"
      >
        <div className="stage-tick tick" />

        <div className="layer layer-shop">
          <div className="ui-bar">
            <b>Keerai</b>
            <span className="ui-search">
              <Search /> Search greens
            </span>
            <ShoppingBasket />
          </div>
          <div className="ui-hero">
            <Image
              src={greens}
              alt=""
              fill
              quality={60}
              sizes="(max-width: 860px) 100vw, 60vw"
            />
            <p>Picked at five. Yours by seven.</p>
          </div>
          <div className="ui-grid">
            {products.map((p) => (
              <div key={p.name}>
                <div className="ui-thumb">
                  <Image
                    src={greens}
                    alt=""
                    fill
                    quality={60}
                    sizes="30vw"
                    style={{ transformOrigin: p.pos }}
                  />
                </div>
                <span>{p.name}</span>
                <b>{p.price}</b>
              </div>
            ))}
          </div>
        </div>

        <div className="layer layer-app">
          <p className="ui-title">Arriving in</p>
          <p className="ui-min">12 min</p>
          <svg viewBox="0 0 200 150" className="ui-route">
            <path d="M20 20H90V75H150V130" />
            <circle cx="20" cy="20" r="8" />
            <circle cx="150" cy="130" r="12" className="end" />
          </svg>
          <ul>
            <li>
              Packed <Ticks count={2} />
            </li>
            <li>
              On the way <Ticks count={1} />
            </li>
          </ul>
        </div>

        <div className="layer layer-assistant">
          <p className="ui-title">Assistant</p>
          <p className="ui-in">Any drumstick leaves today?</p>
          <p className="ui-out">
            Yes, 14 bunches left. Shall I add one to your 7 am delivery?
          </p>
          <p className="ui-in">Two please</p>
          <p className="ui-out">
            Added. <Ticks count={2} />
          </p>
        </div>

        <p className="float float-pay">
          <Ticks count={2} /> Paid ₹65
        </p>
        <p className="float float-bell">
          <Bell /> Coriander is running low
        </p>
      </div>
      <p className="show-note">
        Sample screens for a concept project. The shop and its prices are
        invented.
      </p>
    </section>
  );
}
