import { dashboardheader } from "./dashboardheader";
import { dashboardsidebar } from "./dashboardsidebar";

export function dashboardLayout() {
    return`
        <div class="flex px-[60px] py-8 gap-x-8">

        <div>
         ${dashboardsidebar()}
        </div> 

        <div class="flex flex-col flex-1 min-w-0">
            ${dashboardheader()}
            <main id="dashboard-content" class="flex-1 py-8">

            </main>
        </div>

        
    </div>
    `;
}