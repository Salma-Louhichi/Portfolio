/**
 * Certificates and hackathon placements shown in the contact section.
 * Add entries here (image in /public/images/awards/) to show them on the site, e.g.:
 *
 * {
 *     src: "/images/awards/my-certificate.png",
 *     title: "Course name",
 *     issuer: "Issuer",
 *     year: 2026,
 *     description: "Short description",
 *     course: "Full course name",
 *     shortCourse: "Short name",
 *     href: "https://link-to-the-credential",
 *     label: "Certificate",
 * },
 */
export const awardsAndCertifs: Array<{
    src: string;
    title: string;
    issuer?: string;
    year: number;
    description?: string;
    course?: string;
    shortCourse?: string;
    program?: string;
    href?: string;
    label: "Certificate" | "Hackathon";
    slowLoadWarning?: boolean;
    imgClassName?: string;
    host?: string;
    rank?: string;
    forceHint?: boolean;
}> = []
