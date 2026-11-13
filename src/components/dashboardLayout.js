import { dashboardheader } from "./dashboardheader";
import { dashboardsidebar } from "./dashboardsidebar";

export function dashboardLayout() {
    return`
        <div class="flex h-screen overflow-hidden items-start px-[60px] py-8 gap-x-8">

            ${dashboardsidebar()}

            <div class="flex flex-col flex-1 min-w-0 h-full overflow-hidden">

                ${dashboardheader()}

                <main id="dashboard-content" class="flex-1 min-h-0 py-8 overflow-y-auto scrollbar-none">

                </main>

            </div>

        </div>
    `;
}