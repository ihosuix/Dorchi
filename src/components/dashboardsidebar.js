export function dashboardsidebar() {
    return`
    <aside class="flex flex-col shrink-0 w-80 h-[calc(100vh-4rem)] min-h-0 rounded-3xl py-6 bg-blue2 scrollbar-none">
        <div class="flex justify-center items-center bg-blue2">
        <img src="../../public/pic/logo2.png" alt="" class="h-10">
        </div>

        <nav class=" flex flex-col flex-1 min-h-0 px-6 mt-8 pb-6 gap-y-1 overflow-y-auto scrollbar-none">
            <a data-page="dashboard" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5 bg-blue1" href="#">
                  <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/3dcube2.svg"
                  data-icon-active="../../public/pic/3dcube.svg"
                  alt=""
                  >
                <span class="font-estedad font-semibold text-xs text-white">داشبورد</span>
            </a>
            <a data-page="myCourses" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/signpost.svg"
                  data-icon-active="../../public/pic/signpost2.svg"
                  alt=""
                  >
                <span class="font-estedad font-semibold text-xs ">دوره های من</span>
            </a>
            <a data-page="favorites" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/signpost.svg"
                  data-icon-active="../../public/pic/signpost2.svg"
                  alt=""
                  >
                  <span class="font-estedad  font-semibold text-xs ">علاقه مندی ها</span>
            </a>
            <a data-page="notifications" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/signpost.svg"
                  data-icon-active="../../public/pic/signpost2.svg"
                  alt=""
                  >
                <span class="font-estedad  font-semibold text-xs ">اعلان ها</span>
            </a>
            <a data-page="accountInfo" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/signpost.svg"
                  data-icon-active="../../public/pic/signpost2.svg"
                  alt=""
                  >
                <span class="font-estedad  font-semibold text-xs ">اطلاعات حساب</span>
            </a>
            
            <span class="font-pelak font-bold text-[16px] flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5">برگزار کنندگان</span>
            
            <a data-page="createEvent" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/signpost.svg"
                  data-icon-active="../../public/pic/signpost2.svg"
                  alt=""
                  >
                <span class="font-estedad  font-semibold text-xs ">ایجاد دوره و رویداد</span>
            </a>
            <a data-page="manageEvents" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/signpost.svg"
                  data-icon-active="../../public/pic/signpost2.svg"
                  alt=""
                  >
                <span class="font-estedad  font-semibold text-xs ">مدیریت دوره و رویدادها</span>
            </a>

            <span class="font-pelak font-bold text-[16px] flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5">سایر</span>

            <a data-page="accountRequest" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/signpost.svg"
                  data-icon-active="../../public/pic/signpost2.svg"
                  alt=""
                  >
                <span class="font-estedad font-semibold text-xs ">درخواست تغییر حساب  </span>
            </a>
            <a class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/signpost.svg"
                  data-icon-active="../../public/pic/signpost2.svg"
                  alt=""
                  >
                <span class="font-estedad font-semibold text-xs">بازگشت به سایت</span>
            </a>
            <a id="logout-btn" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/signpost.svg"
                  data-icon-default="../../public/pic/signpost.svg"
                  data-icon-active="../../public/pic/signpost2.svg"
                  alt=""
                  >
                <span class="font-estedad font-semibold text-xs">خروج از حساب</span>
            </a>

        </nav>
    </aside>
    
    `;
}