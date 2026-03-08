import React from 'react';
import ContactHero from '@/components/contact/ContactHero';
import ContactMain from '@/components/contact/ContactMain';

import ContactMap from '@/components/contact/ContactMap';

export const metadata = {
    title: 'Contact | Shree Balaji Group',
    description: 'Reach out to Shree Balaji Group for your next residential, commercial, or industrial project in Ahmedabad.',
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-bg">
            <ContactHero />
            <ContactMain />
            <ContactMap />
        </main>
    );
}
