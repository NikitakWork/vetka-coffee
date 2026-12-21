import type { Metadata } from "next";
import { Accordion, Facts } from "@/components/Parts";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Delivery",
  description: "Delivery times, costs and methods for Vetka coffee across the US: roasting schedule, free shipping from $60, tracking.",
};

const QA: [string, string][] = [
  [
    "When will my order be roasted and shipped?",
    "We roast on Tuesdays and Fridays. An order placed before 2 p.m. on Tuesday goes into that day's roast; an order placed after 2 p.m. on Tuesday, or on Wednesday or Thursday, goes into the Friday roast. We ship the day after roasting, that is, on Wednesday and Saturday.",
  ],
  [
    "How long does delivery take?",
    "Within Brookhaven by courier, 1–2 days after shipping. Across the US by carrier or postal service, 2–7 days depending on the region. The times are for normal conditions and may grow during holiday weeks.",
  ],
  [
    "How much does shipping cost?",
    "$6 on orders under $60. From $60, shipping across the US is free. The amount is calculated from the price of the coffee, excluding shipping.",
  ],
  [
    "Can I pick up my order myself?",
    "Yes, at the roastery in Brookhaven, Monday to Friday from 10 a.m. to 6 p.m. Pickup is free, and your order will be ready on the shipping day. The address is in the confirmation email. As a reminder, this is a practice project and no orders are actually accepted.",
  ],
  [
    "How do I track my parcel?",
    "The tracking number arrives by email on the shipping day. You can use it to follow the parcel on the carrier's website.",
  ],
  [
    "How fresh will the coffee be?",
    "The bag arrives 3–8 days after roasting. That is the tastiest period: the beans have rested but have not gone flat. The roast date is printed on every bag.",
  ],
  [
    "How do you grind the coffee?",
    "We grind on the roasting day for the brewing method you choose: pour-over, AeroPress, French press, espresso or moka pot. If the method did not suit you, write to us and we will suggest a grind setting.",
  ],
  [
    "What if I do not like the coffee?",
    "Write to us within 14 days of receiving it. We will pick another lot or refund unopened bags; opened coffee cannot be returned, but we will try to help you adjust the recipe.",
  ],
];

export default function Delivery() {
  return (
    <div className={`${container} py-10 md:py-14`}>
      <h1 className="text-4xl">Delivery and payment</h1>
      <p className="prose-serif mt-4 text-ash">
        We roast to order, so coffee ships not on the day you place the order but the day after the next roast.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 className="mb-5 text-2xl">At a glance</h2>
          <Facts
            rows={[
              ["Roasting", "Tuesday and Friday"],
              ["Shipping", "Wednesday and Saturday"],
              ["Transit time", "1–2 days within Brookhaven, 2–7 across the US"],
              ["Cost", "$6, free from $60"],
              ["Pickup", "free, Mon–Fri 10 a.m.–6 p.m."],
            ]}
          />
        </div>
        <div>
          <h2 className="mb-5 text-2xl">Questions and answers</h2>
          <div className="border-t border-espresso/80">
            {QA.map(([q, a], i) => (
              <Accordion key={q} title={q} open={i === 0}>
                <p className="prose-serif">{a}</p>
              </Accordion>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
