import { CvView } from "#/components/CvView";
import { fetchCv, type Locale } from "#/lib/cv";
import { forRole } from "#/lib/roles";
export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
	const { locale } = await params;
	return (
		<CvView
			cv={forRole(await fetchCv(locale), locale, "frontend")}
			locale={locale}
			focusRole="frontend"
		/>
	);
}
