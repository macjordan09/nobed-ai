"use client";

import { useState } from "react";
import { SCENARIOS, smsReply } from "@/lib/scenarios";

const EXAMPLES = SCENARIOS.map((s) => `${s.sms.care} ${s.sms.place}`);

/** The same ranking as a text message. Runs in the page: nothing is sent. */
export function SmsPreview({ start = EXAMPLES[0] }: { start?: string }) {
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState(start);
  const send = (text: string) => {
    if (!text.trim()) return;
    setSent(text.trim());
    setDraft("");
  };
  return (
    <div className="nb-split">
      <div>
        <h2>
          The same answer by text message
        </h2>
        <p className="nb-lead">
          Simulated on sample data. A live short code is <b>planned</b>.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {EXAMPLES.map((e) => (
            <button key={e} type="button" className="nb-btn nb-btn--line !min-h-[46px] !px-4 !text-[15px]" onClick={() => send(e)}>
              {e}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto w-full max-w-[400px] rounded-[36px] p-4" style={{ background: "var(--black)" }}>
        <div className="rounded-[24px] p-4" style={{ background: "var(--mist)" }}>
          <div aria-live="polite" className="grid min-h-[230px] content-end gap-3 text-[15px] leading-relaxed">
            <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-md px-4 py-2 font-bold text-white" style={{ background: "var(--green)" }}>
              {sent}
            </p>
            <p className="mr-auto max-w-[92%] rounded-2xl rounded-bl-md bg-white px-4 py-3">{smsReply(sent)}</p>
          </div>
          <form
            className="mt-4 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
          >
            <label className="nb-field min-w-0 flex-1">
              <span className="sr-only">Your text message</span>
              <input value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={60} autoComplete="off" />
            </label>
            <button type="submit" className="nb-btn !min-h-[50px] !px-5">
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
