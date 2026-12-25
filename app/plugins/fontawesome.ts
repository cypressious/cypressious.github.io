import { config, library } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import {
    faBluesky,
    faFirefoxBrowser,
    faGithub,
    faGooglePlay,
    faLinkedin,
    faMastodon,
    faStackOverflow,
    faTwitter,
    faXing
} from '@fortawesome/free-brands-svg-icons';
import {
    faArrowLeft,
    faCircle,
    faEye,
    faFilePdf,
    faGlobe,
    faVideo
} from '@fortawesome/free-solid-svg-icons';

export default defineNuxtPlugin(() => {
    config.autoAddCss = false;
    library.add(
        faCircle, faEye, faFilePdf, faVideo, faArrowLeft, faGlobe,
        faGithub, faStackOverflow, faTwitter, faLinkedin, faXing, faGooglePlay,
        faFirefoxBrowser, faMastodon, faBluesky
    );
});
