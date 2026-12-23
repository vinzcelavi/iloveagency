"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { Scroll, Sheet } from "@silk-hq/components";
import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { BOOKING, CAL_LINK } from "./content";

/*
 * The cal.com drawer behind every booking button and the end of the form, after
 * the root site's app/booking-drawer.tsx: one Silk Sheet, a panel on the right
 * from 768px and a bottom sheet below, opened through context because its
 * triggers are scattered across the page.
 */

// Keys cal.com's per-embed config (ui theme, preload cache): the same string
// wherever the api is touched.
const CAL_NAMESPACE = "booking";

const DESKTOP = "(min-width: 768px)";

function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

// Loads embed.js and preloads the calendar, once, so that it is painted when
// the drawer opens. A failure only loses the head start.
let warmed = false;
function warm() {
  if (warmed) return;
  warmed = true;
  void getCalApi({ namespace: CAL_NAMESPACE }).then((cal) => {
    const brand = {
      "cal-brand": "#111016", // --color-ink
      "cal-brand-emphasis": "#1f1f1f",
      "cal-brand-text": "#ffffff",
    };
    cal("ui", { theme: "light", layout: "month_view", cssVarsPerTheme: { light: brand, dark: brand } });
    cal("preload", { calLink: CAL_LINK });
  });
}

/** What the form hands to cal.com: its answers in the booking notes, and the
 *  visitor's first name and email in the booking fields. */
type BookingPrefill = { notes?: string; name?: string; email?: string };

type BookingDrawer = {
  /** `prefill` comes from the form; the buttons open an empty booking, under
   *  their own words. */
  open: (prefill?: BookingPrefill, title?: string) => void;
  /** Starts loading the embed: on hover and focus of every trigger. */
  warm: () => void;
};

const BookingDrawerContext = createContext<BookingDrawer>({ open: () => {}, warm: () => {} });

export const useBookingDrawer = () => useContext(BookingDrawerContext);

/** Mounted once in the root layout: the context and the sheet itself. */
export function BookingDrawerProvider({ children }: { children: ReactNode }) {
  // "Phone" on the server is safe: nothing is drawn until the drawer opens.
  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
  const [presented, setPresented] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});
  const [title, setTitle] = useState(BOOKING.title);

  // For the visitors hover never reaches: once the page is loaded and idle, so
  // that the third party never competes with it.
  useEffect(() => {
    const schedule = () => {
      if (window.requestIdleCallback) window.requestIdleCallback(warm, { timeout: 4000 });
      else window.setTimeout(warm, 2500); // Safari
    };
    if (document.readyState === "complete") return schedule();
    window.addEventListener("load", schedule, { once: true });
    return () => window.removeEventListener("load", schedule);
  }, []);

  const drawer = useMemo<BookingDrawer>(
    () => ({
      warm,
      open(next = {}, words = BOOKING.title) {
        warm();
        // The menu is in the top layer: left open, it would cover the drawer.
        // Its button takes the focus, which the drawer gives back on closing.
        const menu = document.querySelector<HTMLElement>(":popover-open");
        if (menu) {
          menu.hidePopover();
          document.querySelector<HTMLElement>(`[popovertarget="${menu.id}"]`)?.focus({ preventScroll: true });
        }
        setPrefill(next);
        setTitle(words);
        setPresented(true);
      },
    }),
    [],
  );

  return (
    <BookingDrawerContext.Provider value={drawer}>
      {children}
      <Sheet.Root license="commercial" presented={presented} onPresentedChange={setPresented}>
        <Sheet.Portal>
          <Sheet.View
            className="booking-view"
            contentPlacement={isDesktop ? "right" : "bottom"}
            swipeOvershoot={false}
            nativeEdgeSwipePrevention
          >
            {/* themeColorDimming stays off: Silk only parses rgb() and #hex
                colours and crashes iOS Safari on others. */}
            <Sheet.Backdrop className="booking-backdrop" themeColorDimming={false} />
            {/* The gap around the panel is padding on the Content, with the
                panel inside: Silk zeroes the Content's own margins. */}
            <Sheet.Content className={`booking-content booking-content-${isDesktop ? "side" : "bottom"}`}>
              <div className="booking-panel on-light">
                {/* The iframe swallows touches: the handle is what is left to
                    drag on a phone. */}
                {!isDesktop && <Sheet.Handle action="dismiss" className="booking-handle" />}
                <div className="booking-head">
                  <div>
                    <Sheet.Title className="h6">{title}</Sheet.Title>
                    <Sheet.Description className="subtle">{BOOKING.description}</Sheet.Description>
                  </div>
                  <button
                    type="button"
                    className="booking-close"
                    onClick={() => setPresented(false)}
                    aria-label={BOOKING.close}
                  />
                </div>
                {/* Silk's Scroll hands the gesture back to the sheet at the
                    top, so pulling down there moves the sheet. */}
                <Scroll.Root asChild>
                  <Scroll.View
                    className="booking-scroll"
                    scrollGestureTrap={{ yEnd: true }}
                    safeArea="visual-viewport"
                  >
                    <Scroll.Content>
                      {/* Mounted anew at each opening: embed-react only reads
                          its config once. */}
                      <Cal
                        namespace={CAL_NAMESPACE}
                        calLink={CAL_LINK}
                        config={{ theme: "light", layout: "month_view", ...prefill }}
                      />
                    </Scroll.Content>
                  </Scroll.View>
                </Scroll.Root>
              </div>
            </Sheet.Content>
          </Sheet.View>
        </Sheet.Portal>
      </Sheet.Root>
    </BookingDrawerContext.Provider>
  );
}
