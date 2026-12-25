import { config, library } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import {
    faAndroid,
    faBluesky,
    faFirefoxBrowser,
    faGithub,
    faGooglePlay,
    faHtml5,
    faJava,
    faLinkedin,
    faMastodon,
    faMicrosoft,
    faStackOverflow,
    faTwitter,
    faXing
} from '@fortawesome/free-brands-svg-icons';
import {
    faArrowLeft,
    faCircle,
    faDatabase,
    faEye,
    faFilePdf,
    faGlobe,
    faVideo
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon, FontAwesomeLayers } from '@fortawesome/vue-fontawesome';

config.autoAddCss = false;
library.add(
    faCircle, faEye, faFilePdf, faVideo, faArrowLeft, faGlobe, faDatabase,
    faGithub, faStackOverflow, faTwitter, faLinkedin, faXing, faGooglePlay, faJava, faAndroid, faMicrosoft, faHtml5,
    faFirefoxBrowser, faMastodon, faBluesky
);

export default defineNuxtPlugin(({ vueApp }) => {
    vueApp.component('FontAwesomeIcon', FontAwesomeIcon);
    vueApp.component('FontAwesomeLayers', FontAwesomeLayers);
});
