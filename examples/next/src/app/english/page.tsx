// Server page in another language: its components follow the `RegulaMessages` around them, though they are painted here.
import {
	Alert,
	Breadcrumbs,
	PageHeader,
	Rating,
	SocialButton,
	Spinner,
	StreamGoal,
	StreamPoll,
} from "@jotis-me/react";
import { Textos } from "./textos";

export default function Page() {
	return (
		<Textos>
			<main id="contenido" lang="en" className="flex flex-col items-start gap-6">
				<Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "English" }]} />
				<PageHeader title="In English" back={{ href: "/" }} />
				<Alert title="The figures also follow the language" />
				<SocialButton provider="google" logo={<span>G</span>} href="/" />
				<Rating value={4.5} />
				<Spinner />
				<Spinner label={false} labels={{ loading: "One moment…" }} />
				<StreamGoal label="Followers" current={250} goal={1250} />
				<StreamPoll title="What next?" options={[{ id: "a", label: "Chess", votes: 1284 }]} />
			</main>
		</Textos>
	);
}
