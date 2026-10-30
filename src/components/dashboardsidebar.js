export function dashboardsidebar() {
    return`
    <aside class="flex flex-col w-80 h-screen rounded-3xl py-6 bg-blue2 scrollbar-none">
        <div class="flex justify-center items-center sticky top-0 bg-blue2">
        <img src="../../public/pic/logo2.png" alt="" class="h-10">
        </div>

        <nav class=" flex flex-col px-6 mt-14 gap-y-1 overflow-y-auto scrollbar-none">
            <a data-page="dashboard" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5 bg-blue1" href="#">
                <img src="../../public/pic/3dcube.svg" alt="">
                <span class="font-pelak font-medium text-sm text-white">داشبورد</span>
            </a>
            <a data-page="myCourses" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="../../public/pic/signpost.svg" alt="">
                <span class="font-pelak font-medium text-sm ">دوره های من</span>
            </a>
            <a data-page="favorites" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="../../public/pic/signpost.svg" alt="">
                <span class="font-pelak font-medium text-sm ">علاقه مندی ها</span>
            </a>
            <a data-page="notification" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="../../public/pic/signpost.svg" alt="">
                <span class="font-pelak font-medium text-sm ">اعلان ها</span>
            </a>
            <a data-page="accountInfo" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="../../public/pic/signpost.svg" alt="">
                <span class="font-pelak font-medium text-sm ">اطلاعات حساب</span>
            </a>
            
            <span class="font-pelak font-semibold text-[16px] flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5">برگزار کنندگان</span>
            
            <a data-page="createEvent" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="../../public/pic/signpost.svg" alt="">
                <span class="font-pelak font-medium text-sm ">ایجاد دوره و رویداد</span>
            </a>
            <a data-page="manageEvents" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="../../public/pic/signpost.svg" alt="">
                <span class="font-pelak font-medium text-sm ">مدیریت دوره و رویدادها</span>
            </a>

            <span class="font-pelak font-semibold text-[16px] flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5">سایر</span>

            <a data-page="accountRequest" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="../../public/pic/signpost.svg" alt="">
                <span class="font-pelak font-medium text-sm ">درخواست تغییر حساب  </span>
            </a>
            <a class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="../../public/pic/signpost.svg" alt="">
                <span class="font-pelak font-medium text-sm ">بازگشت به سایت</span>
            </a>
            <a class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img src="../../public/pic/signpost.svg" alt="">
                <span class="font-pelak font-medium text-sm ">خروج از حساب</span>
            </a>

        </nav>
    </aside>
    
    `;
}