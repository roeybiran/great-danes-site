import isPropValid from '@emotion/is-prop-valid';
import type { AppProps } from 'next/app';
import { Leva } from 'leva';
import 'sanitize.css';
import { StyleSheetManager } from 'styled-components';
import SiteHeader from '../site-header';
import '../styles/animations.css';
import '../styles/external-link.css';
import '../styles/fonts.css';
import '../styles/globals.css';
import '../styles/modular-scale.css';
import '../styles/scrollbar.css';
import '../styles/sr-only.css';

// styled-components 6 forwards every prop to the DOM. Forward only valid
// HTML attributes, as v5 did, so layout props like `gutters` stay out.
function shouldForwardProp(propName: string, target: unknown) {
	return typeof target === 'string' ? isPropValid(propName) : true;
}

function MyApp({ Component, pageProps }: AppProps) {
	return (
		<StyleSheetManager shouldForwardProp={shouldForwardProp}>
			<Leva collapsed hidden={process.env.NODE_ENV === 'production'} />
			<SiteHeader />
			<Component {...pageProps} />
		</StyleSheetManager>
	);
}
export default MyApp;
