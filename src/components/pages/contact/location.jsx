import { useEffect, useRef, useState } from "react";
import { LuWifiOff, LuRefreshCw, LuCheck, LuCopy } from "react-icons/lu";
import { FaExclamationTriangle } from "react-icons/fa";
import Reveal from "../../common/reveal";

const address = "123 Business Avenue, Suite 100, Melbourne, VIC 3000";
const mapSrc = "https://maps.google.com/maps?q=Melbourne%20VIC%203000&z=15&output=embed";
const directions =
  "https://www.google.com/maps/dir/?api=1&destination=Melbourne%20VIC%203000";

export default function Location() {
  const [status, setStatus] = useState(() =>
    navigator.onLine ? "loading" : "offline"
  );
  const [attempt, setAttempt] = useState(0);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(null);

  useEffect(() => {
    const goOffline = () => setStatus("offline");
    const goOnline = () => {
      setStatus("loading");
      setAttempt((current) => current + 1);
    };
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  useEffect(() => {
    if (status !== "loading") return;
    const timer = setTimeout(() => setStatus("failed"), 15000);
    return () => clearTimeout(timer);
  }, [status, attempt]);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const retry = () => {
    if (!navigator.onLine) {
      setStatus("offline");
      return;
    }
    setStatus("loading");
    setAttempt((current) => current + 1);
  };

  const handleLoad = () => {
    setStatus(navigator.onLine ? "ready" : "offline");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const ready = status === "ready";

  return (
    <section className="overflow-x-clip bg-[#f9fafb] pb-16 pt-16">
      <div className="mx-auto w-full max-w-[1410px] px-4 sm:px-6">
        <div className="text-center">
          <Reveal animation="zoom">
            <div className="flex items-center justify-center gap-3 text-lg sm:text-xl font-medium uppercase tracking-wide text-[#8b1538]">
              <span className="h-0.5 w-8 bg-[#8b1538] sm:w-12" />
              <span>Location</span>
              <span className="h-0.5 w-8 bg-[#8b1538] sm:w-12" />
            </div>
          </Reveal>
          <Reveal animation="down" delay={150}>
            <h2 className="mt-2 text-4xl font-extrabold leading-tight text-[#111827] sm:text-5xl">
              Visit Our Office
            </h2>
          </Reveal>
          <Reveal animation="up" delay={300}>
            <p className="mx-auto mt-1 max-w-3xl text-lg leading-[30px] text-[#4b5563] sm:text-xl">
              We're conveniently located for your convenience. Stop by our
              office for inquiries, support, or to connect with our team in
              person.
            </p>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal animation="up" delay={150}>
            <div className="overflow-hidden rounded-3xl bg-white shadow-2xl transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-15px_rgba(139,21,56,0.3)]">
              <div className="relative h-[320px] bg-[#f3efec] sm:h-97">
                {status !== "offline" && (
                  <iframe
                    key={attempt}
                    src={mapSrc}
                    title="Headquarters location"
                    onLoad={handleLoad}
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                )}

                <div
                  className={`absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#f3efec] px-6 text-center transition-opacity duration-500 ${
                    ready ? "pointer-events-none opacity-0" : "opacity-100"
                  }`}
                >
                  {status === "offline" || status === "failed" ? (
                    <>
                      <div className="flex size-16 items-center justify-center rounded-full bg-[#fce4ee] text-[#8b1538]">
                        {status === "offline" ? (
                          <LuWifiOff className="size-8" />
                        ) : (
                          <FaExclamationTriangle className="size-7" />
                        )}
                      </div>
                      <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#111827]">
                        {status === "offline"
                          ? "No internet connection"
                          : "The map is taking too long to load"}
                      </h3>
                      <p className="mt-2 max-w-md text-base text-[#4b5563]">
                        {status === "offline"
                          ? "The map can't load because your device is offline. Check your internet connection and try again."
                          : "This is usually a slow or unstable internet connection on your side. Check your connection and try again."}
                      </p>
                      <button
                        type="button"
                        onClick={retry}
                        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#8b1538] px-5 py-2.5 text-base font-medium text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#a01b48] hover:shadow-lg"
                      >
                        <LuRefreshCw className="size-4" />
                        Retry
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="size-12 animate-spin rounded-full border-4 border-[#f3d3df] border-t-[#8b1538]" />
                      <p className="mt-4 animate-pulse text-base font-medium text-[#8b1538]">
                        Loading map…
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold leading-8 text-[#111827]">
                    Headquarters
                  </h3>
                  <p className="mt-1 text-lg leading-6 text-[#4b5563]">
                    123 Business Avenue, Suite 100
                    <br />
                    Melbourne, VIC 3000
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-[42px] items-center justify-center rounded-lg bg-[#8b1538] px-5 text-base font-medium text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#a01b48] hover:shadow-lg"
                  >
                    Get Directions
                  </a>
                  <button
                    type="button"
                    onClick={copy}
                    className="inline-flex h-[42px] min-w-[132px] items-center justify-center gap-2 rounded-lg border border-[#8b1538] bg-white px-5 text-base font-medium text-[#8b1538] transition duration-300 hover:-translate-y-0.5 hover:bg-[#8b1538] hover:text-white hover:shadow-lg"
                  >
                    {copied ? (
                      <LuCheck className="size-4" />
                    ) : (
                      <LuCopy className="size-4" />
                    )}
                    {copied ? "Copied!" : "Copy Address"}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}