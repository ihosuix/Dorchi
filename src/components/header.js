export function header() { 
  return ` 
  <header> <div class="site-container"> 
  <div class="flex flex-row justify-between items-center pt-8">
    <div>
      <img class="h-14"  src="/public/pic/logo.png" alt="">
    </div>

    <div>
      <nav class="flex gap-x-16 items-center">
        <a href="../../index.html" class="font-estedad font-semibold text-xs">صفحه اصلی</a>
        <a href="../src/pages/courses.html" class="font-estedad font-semibold text-xs">دوره ها</a>
        <a href="#" class="font-estedad font-semibold text-xs">خدمات</a>
        <a href="#" class="font-estedad font-semibold text-xs">بلاگ</a>
        <a href="#" class="font-estedad font-semibold text-xs">درباره‌ما</a>
      </nav>
    </div>

    <div class="flex flex-row justify-between items-center gap-x-8">
      <img class="h-6" src="/public/pic/search-icon.svg" alt="search icon">
      <button id="login-button" type="button" class="h-14 w-[130px] font-pelak font-semibold text-xs border border-gray-400 rounded-2xl">
      <a href="../src/pages/auth.html">ورود کاربران</a>
      </button>

<div id="account-menu" class="hidden relative group font-pelak text-xs">
<span class="cursor-pointer">حساب من</span>

<div class="hidden flex-col absolute top-full right-0 w-40 bg-white shadow-lg rounded-xl p-2 gap-1 z-50 border border-gray-100">

    <a href="../src/pages/dashboard.html"
   class="font-estedad text-xs text-gray-700 px-3 py-3 rounded-lg hover:bg-gray-100 transition-colors">
    حساب کاربری
</a>

<div class="h-px bg-gray-100 mx-2"></div>

<button id="logout-button" type="button"
   class="font-estedad text-xs text-red-600 text-right px-3 py-3 rounded-lg hover:bg-red-50 transition-colors">
    خروج از حساب
</button>

</div>
</div>
    </div>

 </div>
 </div>
</header>
`;
}