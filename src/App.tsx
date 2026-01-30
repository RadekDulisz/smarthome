import { useEffect, useMemo, useState } from "react";

type ToggleDevice = {
  id: string;
  name: string;
  isOn: boolean;
};

type BlindDevice = {
  id: string;
  name: string;
  position: number;
};

type SensorState = {
  motion: boolean;
  temperature: number;
  humidity: number;
};

const randomBetween = (min: number, max: number) =>
  Math.round((min + Math.random() * (max - min)) * 10) / 10;

const statusDot = (isOn: boolean) =>
  isOn ? "bg-emerald-400" : "bg-rose-500";

export default function App() {
  const [bulbs, setBulbs] = useState<ToggleDevice[]>([
    { id: "bulb-1", name: "Salon", isOn: false },
    { id: "bulb-2", name: "Sypialnia", isOn: true },
  ]);
  const [sockets, setSockets] = useState<ToggleDevice[]>([
    { id: "socket-1", name: "Telewizor", isOn: false },
    { id: "socket-2", name: "Biurko", isOn: true },
  ]);
  const [blinds, setBlinds] = useState<BlindDevice[]>([
    { id: "blind-1", name: "Salon", position: 80 },
    { id: "blind-2", name: "Kuchnia", position: 40 },
  ]);
  const [sensors, setSensors] = useState<SensorState>({
    motion: false,
    temperature: 22.5,
    humidity: 45,
  });
  const [automationLog, setAutomationLog] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const motion = Math.random() < 0.35;
      const temperature = randomBetween(19, 29);
      const humidity = randomBetween(35, 65);

      setSensors({ motion, temperature, humidity });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (sensors.motion) {
      setBulbs((prev) =>
        prev.map((bulb, index) =>
          index === 0 ? { ...bulb, isOn: true } : bulb
        )
      );
      setAutomationLog((prev) => [
        "Wykryto ruch → włączono światło w salonie.",
        ...prev,
      ]);
    }
  }, [sensors.motion]);

  useEffect(() => {
    if (sensors.temperature > 25) {
      setBlinds((prev) => prev.map((blind) => ({ ...blind, position: 0 })));
      setAutomationLog((prev) => [
        "Temperatura > 25°C → zamknięto rolety.",
        ...prev,
      ]);
    }
  }, [sensors.temperature]);

  const motionLabel = sensors.motion ? "Wykryto" : "Brak";

  const automationPreview = useMemo(
    () => [
      "Jeśli czujnik ruchu wykryje obecność → włącz światło",
      "Jeśli temperatura > 25°C → zamknij rolety",
    ],
    []
  );

  const toggleBulb = (id: string) => {
    setBulbs((prev) =>
      prev.map((bulb) =>
        bulb.id === id ? { ...bulb, isOn: !bulb.isOn } : bulb
      )
    );
  };

  const toggleSocket = (id: string) => {
    setSockets((prev) =>
      prev.map((socket) =>
        socket.id === id ? { ...socket, isOn: !socket.isOn } : socket
      )
    );
  };

  const raiseBlind = (id: string) => {
    setBlinds((prev) =>
      prev.map((blind) =>
        blind.id === id ? { ...blind, position: 100 } : blind
      )
    );
  };

  const lowerBlind = (id: string) => {
    setBlinds((prev) =>
      prev.map((blind) =>
        blind.id === id ? { ...blind, position: 0 } : blind
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <header className="mb-8 space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
            Smart Home Center
          </p>
          <h1 className="text-3xl font-semibold text-white md:text-4xl">
            Dashboard inteligentnego domu
          </h1>
          <p className="max-w-2xl text-slate-300">
            Mockup centrum sterowania urządzeniami smart. Wszystkie dane są
            symulowane i odświeżają się automatycznie.
          </p>
        </header>

        <section className="mb-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h2 className="mb-3 text-lg font-semibold text-white">Automatyzacje</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              {automationPreview.map((rule) => (
                <li key={rule} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {rule}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h2 className="mb-3 text-lg font-semibold text-white">
              Ostatnie akcje
            </h2>
            <div className="space-y-2 text-sm text-slate-300">
              {automationLog.length === 0 ? (
                <p>Brak automatyzacji w tej chwili.</p>
              ) : (
                automationLog.slice(0, 3).map((entry, index) => (
                  <p key={`${entry}-${index}`}>• {entry}</p>
                ))
              )}
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">
              Inteligentne żarówki
            </h2>
            <div className="space-y-4">
              {bulbs.map((bulb) => (
                <div
                  key={bulb.id}
                  className="flex items-center justify-between rounded-xl bg-slate-950/60 px-4 py-3"
                >
                  <div>
                    <p className="font-medium text-white">{bulb.name}</p>
                    <p className="text-sm text-slate-400">Sterowanie światłem</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-3 w-3 rounded-full ${statusDot(bulb.isOn)}`}
                    />
                    <button
                      className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-400 hover:text-emerald-300"
                      onClick={() => toggleBulb(bulb.id)}
                    >
                      {bulb.isOn ? "Wyłącz" : "Włącz"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">Gniazdka smart</h2>
            <div className="space-y-4">
              {sockets.map((socket) => (
                <div
                  key={socket.id}
                  className="flex items-center justify-between rounded-xl bg-slate-950/60 px-4 py-3"
                >
                  <div>
                    <p className="font-medium text-white">{socket.name}</p>
                    <p className="text-sm text-slate-400">Zasilanie urządzeń</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-3 w-3 rounded-full ${statusDot(socket.isOn)}`}
                    />
                    <button
                      className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-400 hover:text-emerald-300"
                      onClick={() => toggleSocket(socket.id)}
                    >
                      {socket.isOn ? "Wyłącz" : "Włącz"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">Rolety</h2>
            <div className="space-y-4">
              {blinds.map((blind) => (
                <div
                  key={blind.id}
                  className="flex flex-col gap-3 rounded-xl bg-slate-950/60 px-4 py-3 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="font-medium text-white">{blind.name}</p>
                    <p className="text-sm text-slate-400">
                      Pozycja: {blind.position}%
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full bg-emerald-400"
                        style={{ width: `${blind.position}%` }}
                      />
                    </div>
                    <button
                      className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-400 hover:text-emerald-300"
                      onClick={() => raiseBlind(blind.id)}
                    >
                      Podnieś
                    </button>
                    <button
                      className="rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-rose-400 hover:text-rose-300"
                      onClick={() => lowerBlind(blind.id)}
                    >
                      Opuść
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">Czujniki</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-950/60 p-4">
                <p className="text-sm text-slate-400">Ruch</p>
                <div className="mt-2 flex items-center gap-2 text-lg font-semibold">
                  <span
                    className={`h-3 w-3 rounded-full ${statusDot(
                      sensors.motion
                    )}`}
                  />
                  {motionLabel}
                </div>
              </div>
              <div className="rounded-xl bg-slate-950/60 p-4">
                <p className="text-sm text-slate-400">Temperatura</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {sensors.temperature}°C
                </p>
              </div>
              <div className="rounded-xl bg-slate-950/60 p-4">
                <p className="text-sm text-slate-400">Wilgotność</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {sensors.humidity}%
                </p>
              </div>
              <div className="rounded-xl bg-slate-950/60 p-4">
                <p className="text-sm text-slate-400">Status automatyzacji</p>
                <p className="mt-2 text-sm text-slate-300">
                  {sensors.motion || sensors.temperature > 25
                    ? "Aktywna"
                    : "Czuwanie"}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
