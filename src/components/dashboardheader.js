export function dashboardheader() {
    return `
        <header>
            <div class="flex flex-row justify-between items-center px-6 w-full h-[88px] rounded-2xl bg-blue2">
                <div class="flex flex-row justify-start items-start gap-x-4">
                    <div class="flex flex-row items-center gap-x-2">
                        <img src="../../public/pic/profile2.png" alt="" class="h-14">

                        <div class="flex flex-col gap-y-2">
                            <h2 id="dashboard-username" class="font-pelak font-semibold text-sm">
                                در حال بارگذاری...
                            </h2>

                            <p id="dashboard-user-type" class="font-pelak font-medium text-xs text-gray-500">

                            </p>
                        </div>
                    </div>

                    <div class="flex mt-1.5">
                        <img src="../../public/pic/arrow-down.svg" alt="" class="h-5">
                    </div>
                </div>

                <div class="flex flex-row gap-x-4">
                    <img src="../../public/pic/setting-2.svg" alt="" class="h-6">
                    <img src="../../public/pic/notification.svg" alt="" class="h-6">
                </div>
            </div>
        </header>
    `;
}