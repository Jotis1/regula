/** A made-up game behind the pieces of the stream. Only atmosphere: it is drawn out of focus and dimmed. */
export function GameBackdrop() {
	return (
		<svg
			viewBox="0 0 1280 720"
			className="absolute inset-0 size-full scale-110 opacity-70 blur-xl"
			aria-hidden="true"
			preserveAspectRatio="xMidYMid slice"
		>
			<rect width="1280" height="720" fill="#141a33" />
			<circle cx="690" cy="170" r="70" fill="#f3e9c6" />
			<path
				d="M0 470L180 330 330 440 520 300 720 460 900 340 1090 450 1280 350V720H0z"
				fill="#202a52"
			/>
			<path d="M0 560q160-90 330-30t350-10 330 0 270-30v230H0z" fill="#18213f" />
			<path d="M590 415h20v22h-20zM632 415h20v22h-20zM602 520v-60h36v60z" fill="#ffc861" />
			<path d="M0 610q300-60 640-30t640-20v160H0z" fill="#0f1630" />
			<path d="M740 560v-44q0-20 18-20t18 20v44z" fill="#4e3bf0" />
			<path d="M740 482q2-20 18-20t19 18l12 4h-49z" fill="#e25b5b" />
			<path d="M776 524l70-22v44z" fill="#ffe7a8" opacity=".35" />
		</svg>
	);
}
