import { route } from 'ziggy-js';
import { ZiggyConfig } from 'ziggy-js';

declare global {
    // These are the globals
    const route: typeof import('ziggy-js').route;
    const Ziggy: ZiggyConfig;

    interface Window {
        route: typeof import('ziggy-js').route;
        Ziggy: ZiggyConfig;
        axios: any;
    }
}

export {};