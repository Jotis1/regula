// The image of Next.js in the components that take one: it fills its place, with `fill` or with its own size.
import { BlogPostCard, InlineCTA, Message, Notification, TeamMemberCard, Testimonial } from "@jotis-me/react";
import Image from "next/image";
import mesa from "../../assets/mesa.webp";

const filled = <Image src={mesa} alt="Una mesa junto a la ventana" fill sizes="400px" />;
const sized = <Image src={mesa} alt="Una mesa junto a la ventana" sizes="400px" />;

export default function Page() {
	return (
		<main id="contenido" className="flex max-w-100 flex-col gap-6">
			<h1 className="font-display text-display-sm font-semibold">Imágenes</h1>
			<BlogPostCard title="Con fill" href="/" image={filled} />
			<BlogPostCard title="Con su tamaño" href="/" image={sized} />
			<TeamMemberCard type="image-top" name="Ada Lovelace" role="Matemática" image={filled} />
			<TeamMemberCard
				type="image-glass-full-width"
				name="Grace Hopper"
				role="Almirante"
				image={sized}
			/>
			<Testimonial quote="La reserva tarda un minuto." name="Arthur Dent" image={filled} />
			<InlineCTA title="Reserva tu mesa" description="Abrimos de martes a domingo." image={filled} />
			<Notification title="Mesa confirmada" description="Hoy a las nueve." image={sized} />
			<Message
				type="link-preview"
				author="Ford"
				time="12:42"
				link={{ url: "/", title: "La carta", image: sized }}
			/>
		</main>
	);
}
