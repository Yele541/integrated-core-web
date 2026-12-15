import { BatteryCharging, CloudOff, Lock, Workflow } from "lucide-react";

const principles = [
  {
    icon: BatteryCharging,
    title: "Power-Outage Failover",
    description:
      "Access control units and farm telemetry controllers ship with dedicated UPS battery reserves so doors, attendance logs, and solar pumps keep running during grid interruptions.",
  },
  {
    icon: CloudOff,
    title: "Offline-First Field Sync",
    description:
      "Our mobile and edge applications store transactions locally in encrypted SQLite queues and automatically reconcile with the cloud the moment GSM or Wi-Fi returns.",
  },
  {
    icon: Lock,
    title: "Anti-Cloning NFC Cryptography",
    description:
      "For corporate security and mining gates, we deploy MIFARE DESFire EV3 mutual authentication—preventing cheap UID badge cloning common in legacy systems.",
  },
  {
    icon: Workflow,
    title: "Local Payment & ERP Integration",
    description:
      "Connect tap-card checkouts, payroll attendance, and weighbridge records directly with Zambian mobile money webhooks, Odoo, Sage, and ZRA-ready invoicing workflows.",
  },
];

export function ArchitectureSection() {
  return (
    <section
      id="architecture"
      className="border-b border-obsidian-border bg-obsidian-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sage-light">
            Built for Zambian Operating Conditions
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Why generic off-the-shelf software fails in the field—and how we
            engineer around it.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-obsidian-border bg-obsidian p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sage/15 text-sage-light">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-sand">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}