import { adminSidebar } from "./adminSidebar.js";
import { adminHeader } from "./adminHeader.js";

export function adminLayout() {
    return `
        <div class="flex h-screen overflow-hidden">

            ${adminSidebar()}

            <div class="flex flex-col flex-1 min-w-0 h-full overflow-hidden p-8">

                ${adminHeader()}

                <main id="admin-content" class="flex-1 min-h-0 py-8 overflow-y-auto scrollbar-none">

                </main>

            </div>

        </div>
    `;
}