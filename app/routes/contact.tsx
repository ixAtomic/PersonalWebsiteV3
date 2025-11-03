import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await fetch('https://n8n.jaredsauve.com/webhook/d72e685e-80bb-4b83-baf1-cd807c522949', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
      }
      alert('Message sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      console.error(err);
      alert('Error sending message');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="space-y-6">
      <header className="space-y-2 text-center md:text-left">
        <h1 className="text-3xl font-semibold sm:text-4xl">Let's Connect</h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 sm:text-base">
          Reach out on your preferred platform or drop a quick note—I'll get back to you as soon as I can.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="h-full rounded-2xl shadow-sm">
          <div className="space-y-3 text-center md:text-left">
            <h2 className="text-xl font-semibold">Get in touch</h2>
            <p>You can reach me on GitHub or LinkedIn, or send a message using the form.</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Button
                icon="pi pi-github"
                label="GitHub"
                className="w-full sm:w-auto"
                severity="secondary"
                outlined
                aria-label="GitHub"
                onClick={() => window.open('https://github.com/ixAtomic', '_blank')}
              />
              <Button
                icon="pi pi-linkedin"
                label="LinkedIn"
                className="w-full sm:w-auto"
                severity="secondary"
                outlined
                aria-label="LinkedIn"
                onClick={() => window.open('https://www.linkedin.com/in/jared-sauve/', '_blank')}
              />
              <Button
                icon="pi pi-envelope"
                label="Email"
                className="w-full sm:w-auto"
                severity="secondary"
                outlined
                aria-label="Email"
                onClick={() => (window.location.href = 'mailto:jaredasauve@gmail.com')}
              />
            </div>
          </div>
        </Card>

        <Card className="h-full rounded-2xl shadow-sm">
          <h2 className="text-xl font-semibold">Message Me</h2>
          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
            <InputText
              placeholder="Your name"
              aria-label="Your name"
              value={name}
              onChange={(e) => setName((e.target as HTMLInputElement).value)}
              className="w-full"
            />
            <InputText
              placeholder="Your email"
              aria-label="Your email"
              value={email}
              onChange={(e) => setEmail((e.target as HTMLInputElement).value)}
              className="w-full"
            />
            <InputTextarea
              rows={5}
              placeholder="Your message"
              aria-label="Your message"
              value={message}
              onChange={(e) => setMessage((e.target as HTMLTextAreaElement).value)}
              className="w-full"
              autoResize
            />
            <Button
              label={sending ? 'Sending...' : 'Send Message'}
              type="submit"
              disabled={sending}
              className="w-full sm:w-auto"
            />
          </form>
        </Card>
      </div>
    </section>
  );
}
