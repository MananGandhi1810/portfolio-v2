import ContactForm from "./ContactForm";

export default async function ContactPage({
    searchParams,
}: {
    searchParams: Promise<{ subject?: string | string[] }>;
}) {
    const { subject } = await searchParams;
    const initialSubject = typeof subject === "string" ? subject.trim().slice(0, 120) : "";

    return <ContactForm key={initialSubject} initialSubject={initialSubject} />;
}
