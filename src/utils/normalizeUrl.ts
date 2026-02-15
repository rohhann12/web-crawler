export function normalizeUrl(url:string|string[]){
    if(typeof url==="string"){
        const u=new URL(url)
        u.hostname=u.hostname.replace(/^www\./,"")
        u.hash = "";
        if(u.pathname!=="/" && u.pathname.endsWith("/")){
            u.pathname.slice(0,-1)
        }
        const TRACKING_PARAMS = [/^utm_/i, /^fbclid$/i, /^gclid$/i];
            for (const key of [...u.searchParams.keys()]) {
                if (TRACKING_PARAMS.some(rx => rx.test(key))) {
                u.searchParams.delete(key);
                }
            }

        // Sort remaining query params
        u.searchParams.sort();
        return u.toString();
    }
    return url
}