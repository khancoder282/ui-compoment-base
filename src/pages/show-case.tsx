import { CONFIG } from "src/config-global";

import ShowCaseView from "src/sections/show-case";

export default function ShowCase() {
    return (
        <>
        <title>{`Show Case - ${CONFIG.appName}`}</title>
        <ShowCaseView/>
        </>
    );
}