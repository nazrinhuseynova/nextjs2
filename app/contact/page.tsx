import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="mt-1 text-muted">
          Have a question or suggestion? Send us a message.
        </p>
      </div>

      <ContactForm />

      <div className="rounded-card border border-line bg-surface p-6 text-sm">
        <p>Email: support@glowbeauty.example</p>
        <p>Location: Step IT Academy, Baku Koroglu Rehimov 71</p>
      </div>
    </section>
  );
}