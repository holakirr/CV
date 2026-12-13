import type { Metadata } from "next";
import { CvView } from "#/components/CvView";
import { OG_LOCALES, SITE_URL } from "#/constants/meta";
import { fetchCv, type Locale } from "#/lib/cv";
import { forRole, type Role, rolePath, roles } from "#/lib/roles";

type Props = { params: Promise<{ locale: Locale; role: Role }> };
export const dynamicParams = false;
export function generateStaticParams() {
	return roles.filter((role) => role !== "frontend").map((role) => ({ role }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { role, locale } = await params;
	const cv = forRole(await fetchCv(locale), locale, role);
	const title = `${cv.name} | ${cv.headline}`;
	const description = cv.description;
	const url = SITE_URL + rolePath(locale, role);
	return {
		title,
		description,
		alternates: {
			canonical: url,
			languages: { en: SITE_URL + rolePath("en", role), ru: SITE_URL + rolePath("ru", role) },
		},
		openGraph: { title, description, url, locale: OG_LOCALES[locale] },
		twitter: { title, description, card: "summary" },
	};
}
export default async function RolePage({ params }: Props) {
	const { role, locale } = await params;
	return (
		<CvView cv={forRole(await fetchCv(locale), locale, role)} locale={locale} focusRole={role} />
	);
}
