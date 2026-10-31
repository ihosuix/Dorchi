import { dashboardheader } from "./dashboardheader";
import { dashboardsidebar } from "./dashboardsidebar";

export function dashboardLayout() {
    return`
        <div class="flex min-h-screen items-start px-[60px] py-8 gap-x-8">

            ${dashboardsidebar()}

            <div class="flex flex-col flex-1 min-w-0 min-h-[calc(100vh-4rem)]">

                ${dashboardheader()}

                <main id="dashboard-content" class="flex-1 py-8">

                </main>

            </div>

        </div>
    `;
}