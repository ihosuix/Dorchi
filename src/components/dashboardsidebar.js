
export function dashboardsidebar() {
    return `
    <aside class="flex flex-col shrink-0 w-80 h-screen min-h-0 pb-6 pt-14 bg-blue2 scrollbar-none">

        <div class="flex justify-center items-center bg-blue2">
            <img src="../../public/pic/logo2.png" alt="" class="h-10">
        </div>

        <nav class="flex flex-col flex-1 min-h-0 px-6 mt-8 pb-6 gap-y-1 overflow-y-auto scrollbar-none">

            <a data-page="dashboard" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5 bg-blue1" href="#">
                <img src="/pic/signpost.svg" data-icon-default="../../public/pic/3dcube.svg" data-icon-active="../../public/pic/3dcube2.svg" alt="">
                <span class="font-estedad font-semibold text-xs text-white">داشبورد</span>
            </a>

            <a data-page="myCourses" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="/pic/signpost.svg" data-icon-default="../../public/pic/signpost.svg" data-icon-active="../../public/pic/signpost2.svg" alt="">
                <span class="font-estedad font-semibold text-xs">برنامه های من</span>
            </a>

            <a data-page="favorites" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="/pic/signpost.svg" data-icon-default="../../public/pic/signpost.svg" data-icon-active="../../public/pic/signpost2.svg" alt="">
                <span class="font-estedad font-semibold text-xs">علاقه مندی ها</span>
            </a>

            <a data-page="notifications" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="/pic/signpost.svg" data-icon-default="../../public/pic/signpost.svg" data-icon-active="../../public/pic/signpost2.svg" alt="">
                <span class="font-estedad font-semibold text-xs">اعلان ها</span>
            </a>

            <a data-page="accountInfo" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="/pic/signpost.svg" data-icon-default="../../public/pic/signpost.svg" data-icon-active="../../public/pic/signpost2.svg" alt="">
                <span class="font-estedad font-semibold text-xs">پروفایل کاربری</span>
            </a>

            <span data-organizer-heading class="font-pelak font-bold text-base flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5">
                برگزارکنندگان
            </span>

            <!-- گزینه های مخصوص برگزارکننده -->

            <a
                data-page="createEvent"
                data-organizer-only
                aria-disabled="true"
                title="برای استفاده از این بخش، حساب شما باید به برگزارکننده ارتقا یابد."
                class="flex flex-row justify-between items-center rounded-2xl gap-x-2 px-6 py-5 bg-gray-100 border border-gray-200 opacity-60 cursor-not-allowed pointer-events-none"
                href="#">

                <div class="flex items-center gap-x-2">
                    <img src="/pic/signpost.svg" data-icon-default="../../public/pic/signpost.svg" data-icon-active="../../public/pic/signpost2.svg" alt="" class="grayscale">
                    <span class="font-estedad font-semibold text-xs text-gray-500">
                        ایجاد دوره و رویداد
                    </span>
                </div>

                <span class="font-estedad text-[10px] text-gray-500 bg-white border border-gray-200 rounded-lg px-2 py-1 whitespace-nowrap">
                    ویژه برگزارکنندگان
                </span>
            </a>

            <a
                data-page="manageEvents"
                data-organizer-only
                aria-disabled="true"
                title="برای استفاده از این بخش، حساب شما باید به برگزارکننده ارتقا یابد."
                class="flex flex-row justify-between items-center rounded-2xl gap-x-2 px-6 py-5 bg-gray-100 border border-gray-200 opacity-60 cursor-not-allowed pointer-events-none"
                href="#">

                <div class="flex items-center gap-x-2">
                    <img src="/pic/signpost.svg" data-icon-default="../../public/pic/signpost.svg" data-icon-active="../../public/pic/signpost2.svg" alt="" class="grayscale">
                    <span class="font-estedad font-semibold text-xs text-gray-500">
                        مدیریت دوره و رویدادها
                    </span>
                </div>

                <span class="font-estedad text-[10px] text-gray-500 bg-white border border-gray-200 rounded-lg px-2 py-1 whitespace-nowrap">
                    ویژه برگزارکنندگان
                </span>
            </a>

            <span class="font-pelak font-bold text-base flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5">
                سایر
            </span>

            <a data-page="accountRequest" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="/pic/signpost.svg" data-icon-default="../../public/pic/signpost.svg" data-icon-active="../../public/pic/signpost2.svg" alt="">
                <span class="font-estedad font-semibold text-xs">درخواست تغییر حساب</span>
            </a>

            <a class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="/pic/signpost.svg" alt="">
                <span class="font-estedad font-semibold text-xs">بازگشت به سایت</span>
            </a>

           <a class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/logout.svg"
                  alt=""
                  >
                <span id="logout-btn" class="font-estedad font-semibold text-xs text-[#C30000]">خروج از حساب</span>
            </a>


        </nav>
    </aside>
    `;
}
