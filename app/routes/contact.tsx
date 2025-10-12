import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import React from 'react';

export default function Contact() {
  return (
    <>
        <h3 className="text-2xl font-semibold mb-4">Let's Connect</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <h4 className="font-semibold">Get in touch</h4>
            <p className="mt-2">You can reach me on GitHub or LinkedIn, or send a message using the form.</p>
            <div className="mt-4 flex gap-3">
              <Button icon="pi pi-github" className="p-button-outlined" aria-label="GitHub" onClick={() => window.open('https://github.com/jaredsauve', '_blank')} />
              <Button icon="pi pi-linkedin" className="p-button-outlined" aria-label="LinkedIn" onClick={() => window.open('https://www.linkedin.com/in/jaredsauve', '_blank')} />
              <Button icon="pi pi-envelope" className="p-button-outlined" aria-label="Email" onClick={() => window.location.href = 'mailto:hello@jaredsauve.com'} />
            </div>
          </Card>

          <Card>
            <h4 className="font-semibold">Message Me</h4>
            <div className="mt-3 flex flex-col gap-3">
              <InputText placeholder="Your name" aria-label="Your name" />
              <InputText placeholder="Your email" aria-label="Your email" />
              <InputTextarea rows={5} placeholder="Your message" aria-label="Your message" />
              <Button label="Send Message" />
            </div>
          </Card>
        </div>
    </>
  );
}
