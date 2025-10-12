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
    <>
      <h3 className="text-2xl font-semibold mb-4">Let's Connect</h3>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <h4 className="font-semibold">Get in touch</h4>
          <p className="mt-2">You can reach me on GitHub or LinkedIn, or send a message using the form.</p>
          <div className="mt-4 flex gap-3">
            <Button icon="pi pi-github" className="p-button-outlined" aria-label="GitHub" onClick={() => window.open('https://github.com/ixAtomic', '_blank')} />
            <Button icon="pi pi-linkedin" className="p-button-outlined" aria-label="LinkedIn" onClick={() => window.open('https://www.linkedin.com/in/jared-sauve/', '_blank')} />
            <Button icon="pi pi-envelope" className="p-button-outlined" aria-label="Email" onClick={() => (window.location.href = 'mailto:jaredasauve@gmail.com')} />
          </div>
        </Card>

        <Card>
          <h4 className="font-semibold">Message Me</h4>
          <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-3">
            <InputText
              placeholder="Your name"
              aria-label="Your name"
              value={name}
              onChange={(e) => setName((e.target as HTMLInputElement).value)}
            />
            <InputText
              placeholder="Your email"
              aria-label="Your email"
              value={email}
              onChange={(e) => setEmail((e.target as HTMLInputElement).value)}
            />
            <InputTextarea
              rows={5}
              placeholder="Your message"
              aria-label="Your message"
              value={message}
              onChange={(e) => setMessage((e.target as HTMLTextAreaElement).value)}
            />
            <Button label={sending ? 'Sending...' : 'Send Message'} type="submit" disabled={sending} />
          </form>
        </Card>
      </div>
    </>
  );
}
