export function adminSidebar() {
  return `
    <aside id="admin-sidebar" class="flex flex-col shrink-0 w-80 h-screen min-h-0 pb-6 pt-14 bg-blue2 scrollbar-none">
        <div class="flex justify-center items-center bg-blue2">
        <img src="../../public/pic/logo2.png" alt="" class="h-10">
        </div>

        <nav class=" flex flex-col flex-1 min-h-0 px-6 mt-8 pb-6 gap-y-1 overflow-y-auto scrollbar-none">
            <a data-page="overview" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5 bg-blue1" href="#">
                  <img
                  src="/pic/3dcube2.svg"
                  data-icon-default="/pic/3dcube.svg"
                  data-icon-active="/pic/3dcube2.svg"
                  alt=""
                  >
                <span class="font-estedad font-semibold text-xs text-white">داشبورد</span>
            </a>
            <a data-page="users" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/profile-2user.svg"
                  data-icon-default="pic/profile-2user.svg"
                  data-icon-active="pic/profile-2user2.svg"
                  alt=""
                  >
                <span class="font-estedad font-semibold text-xs ">کاربران</span>
            </a>
            <a data-page="organizerRequests" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/tick-circle.svg"
                  data-icon-default="/pic/tick-circle.svg"
                  data-icon-active="/pic/tick-circle2.svg"
                  alt=""
                  >
                  <span class="font-estedad  font-semibold text-xs ">درخواست ها</span>
            </a>
            <a data-page="courses" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/weight.svg"
                  data-icon-default="/pic/weight.svg"
                  data-icon-active="/pic/weight2.svg"
                  alt=""
                  >
                <span class="font-estedad  font-semibold text-xs ">دوره ها</span>
            </a>
            <a data-page="events" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/coffee.svg"
                  data-icon-default="/pic/coffee.svg"
                  data-icon-active="/pic/coffee2.svg"
                  alt=""
                  >
                <span class="font-estedad  font-semibold text-xs ">رویدادها</span>
            </a>
            
            <a data-page="registrations" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/verify.svg"
                  data-icon-default="/pic/verify.svg"
                  data-icon-active="/pic/verify2.svg"
                  alt=""
                  >
                <span class="font-estedad  font-semibold text-xs ">ثبت نام ها</span>
            </a>
            <a data-page="categories" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/filter.svg"
                  data-icon-default="/pic/filter.svg"
                  data-icon-active="/pic/filter2.svg"
                  alt=""
                  >
                <span class="font-estedad  font-semibold text-xs ">دسته بندی ها</span>
            </a>

            <a data-page="notifications" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/notification.svg"
                  data-icon-default="/pic/notification.svg"
                  data-icon-active="/pic/notification2.svg"
                  alt=""
                  >
                <span class="font-estedad font-semibold text-xs ">اعلان ها</span>
            </a>
            <a data-page="support" class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
            <img
            src="/pic/messages.svg"
            data-icon-default="/pic/messages.svg"
            data-icon-active="/pic/messages2.svg"
            alt=""
            >
            <span class="font-estedad font-semibold text-xs">پشتیبانی کاربران</span>
           </a>
            <a class="flex flex-row justify-start items-center rounded-2xl gap-x-2 px-6 py-5" href="#">
                <img
                  src="/pic/logout.svg"
                  alt=""
                  >
                <span id="admin-logout" class="font-estedad font-semibold text-xs text-[#C30000]">خروج از حساب</span>
            </a>

        </nav>
    </aside>
    
    `;
}
