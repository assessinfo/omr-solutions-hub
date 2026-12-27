import { useEffect, useState } from "react";
import { useHydrated } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { Globe2, MapPin } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { getVisitorLocation } from "@/lib/visitor-location.functions";
import { shouldShowLocationWelcome, welcomeLocation, welcomeMapUrl, welcomeFlagUrl } from "@/lib/visitor-location";
import { company } from "@/lib/content";
import { useDemoBooking } from "./DemoBooking";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function LocationWelcome() {
  const hydrated = useHydrated();
  const loadLocation = useServerFn(getVisitorLocation);
  const { openDemo } = useDemoBooking();
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);
  const [flagFailed, setFlagFailed] = useState(false);
  const location = useQuery({ queryKey: ["visitor-welcome-location"], queryFn: () => loadLocation(), enabled: hydrated, staleTime: Infinity, retry: false, refetchOnWindowFocus: false });
  useEffect(() => {
    if (!location.isSuccess || checked) return;
    setChecked(true);
    // Campaign booking/chat flows and already-open dialogs take priority.
    if (shouldShowLocationWelcome(window.location.search) && !document.querySelector('[role="dialog"][data-state="open"]')) setOpen(true);
  }, [location.isSuccess, checked]);
  const place = location.data ? welcomeLocation(location.data) : null;
  const mapUrl = location.data ? welcomeMapUrl(location.data) : null;
  const flagUrl = location.data ? welcomeFlagUrl(location.data) : null;
  const Icon = location.data?.countryCode === "IN" ? MapPin : Globe2;
  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-3xl p-6 sm:rounded-3xl sm:p-8">
      <div className="flex items-center gap-4">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary"><Icon className="size-7" aria-hidden="true" /></div>
        {open && flagUrl && !flagFailed && <img src={flagUrl} alt={`Flag of ${location.data?.country}`} width={80} height={54} referrerPolicy="no-referrer" onError={() => setFlagFailed(true)} className="h-12 w-20 rounded-md object-contain" />}
      </div>
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">OMR Solutions</p>
      <DialogTitle className="text-2xl leading-snug">{place ? `A warm welcome to our visitors from ${place}!` : "Welcome to OMR Solutions!"}</DialogTitle>
      <DialogDescription className="text-base leading-relaxed">Explore OMR scanning, examination and digitisation solutions. {place ? `Speak with our team about services in ${place}.` : "Speak with our team about services in your area."}</DialogDescription>
      {open && mapUrl && <div className="overflow-hidden rounded-2xl border bg-secondary">
        <iframe src={mapUrl} title={`Map of ${place}`} referrerPolicy="no-referrer" className="h-44 w-full border-0 sm:h-48" tabIndex={-1} />
        <p className="px-4 py-2 text-xs text-muted-foreground">{place} · Google Maps</p>
      </div>}
      <p className="text-xs text-muted-foreground">Location is approximate and may differ if you use a VPN.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Button onClick={() => { setOpen(false); openDemo(); }}>Book a demo</Button>
        <Button asChild variant="outline"><a href={company.whatsappHref} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-4" />Chat on WhatsApp</a></Button>
      </div>
      <Button variant="ghost" onClick={() => setOpen(false)}>Continue browsing</Button>
    </DialogContent>
  </Dialog>;
}