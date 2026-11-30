
export function footer() {
    return `
    <footer class="mt-20 bg-[#F7F9FE] border-t border-[#E8ECF5]">

        <div class="site-container px-5 md:px-10 lg:px-16">

            <!-- Main footer -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-8 lg:gap-x-12 py-16">

                <!-- Brand -->
                <div class="lg:col-span-4">

                    <a href="/index.html"
                       class="inline-flex items-center gap-2">
                        <span class="font-pelak font-bold text-3xl text-blue1">
                            دورچی
                        </span>
                        <span class="w-2 h-2 rounded-full bg-[#FFD220]"></span>
                    </a>

                    <p class="mt-6 max-w-sm font-estedad text-sm leading-9 text-gray-600">
                        دورچی بستری برای معرفی دوره‌ها و رویدادهای آموزشی،
                        ثبت‌نام در برنامه‌ها و ارتباط میان شرکت‌کنندگان و برگزارکنندگان است.
                    </p>

                    <a href="/src/pages/courses.html"
                       class="inline-flex items-center gap-3 mt-7 font-estedad text-sm font-bold text-blue1 hover:text-[#172B67] transition-colors">
                        مشاهده دوره‌ها و رویدادها
                        <span class="text-lg">←</span>
                    </a>

                </div>


                <!-- Site links -->
                <div class="lg:col-span-2">

                    <h3 class="font-pelak font-bold text-base text-[#172B67] mb-7">
                        دورچی
                    </h3>

                    <ul class="flex flex-col gap-5 font-estedad text-sm text-gray-600">

                        <li>
                            <a href="/index.html"
                               class="hover:text-blue1 transition-colors">
                                صفحه اصلی
                            </a>
                        </li>

                        <li>
                            <a href="/src/pages/about.html"
                               class="hover:text-blue1 transition-colors">
                                درباره ما
                            </a>
                        </li>

                        <li>
                            <a href="/src/pages/services.html"
                               class="hover:text-blue1 transition-colors">
                                خدمات ما
                            </a>
                        </li>

                    </ul>

                </div>


                <!-- Services -->
                <div class="lg:col-span-3">

                    <h3 class="font-pelak font-bold text-base text-[#172B67] mb-7">
                        دسترسی به خدمات
                    </h3>

                    <ul class="flex flex-col gap-5 font-estedad text-sm text-gray-600">

                        <li>
                            <a href="/src/pages/courses.html"
                               class="hover:text-blue1 transition-colors">
                                دوره‌های آموزشی
                            </a>
                        </li>

                        <li>
                            <a href="/src/pages/courses.html"
                               class="hover:text-blue1 transition-colors">
                                رویدادها
                            </a>
                        </li>

                        <li>
                            <a href="/src/pages/login.html"
                               class="hover:text-blue1 transition-colors">
                                ورود به حساب کاربری
                            </a>
                        </li>

                    </ul>

                </div>


                <!-- Support -->
                <div class="lg:col-span-3">

                    <h3 class="font-pelak font-bold text-base text-[#172B67] mb-7">
                        راهنما و پشتیبانی
                    </h3>

                    <ul class="flex flex-col gap-5 font-estedad text-sm text-gray-600">

                        <li>
                            <a href="/src/pages/contact.html"
                               class="hover:text-blue1 transition-colors">
                                تماس با ما
                            </a>
                        </li>

                        <li>
                            <a href="/src/pages/contact.html"
                               class="hover:text-blue1 transition-colors">
                                ارسال پیام
                            </a>
                        </li>

                    </ul>

                </div>

            </div>


            <!-- Trust section -->
            <div class="border-t border-[#E5EAF3] py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                <div>
                    <h3 class="font-pelak font-bold text-sm text-[#172B67]">
                        نمادها و مجوزها
                    </h3>

                    <p class="mt-2 font-estedad text-xs text-gray-500">
                        مجوزها و نشان‌های اعتبار دورچی
                    </p>
                </div>

                <div class="flex items-center gap-4">

                    <div class="w-[90px] h-[95px] rounded-xl bg-white border border-[#E5EAF3] flex items-center justify-center p-2">
                        <!-- کد رسمی نماد را اینجا قرار بده -->
                        <span class="font-estedad text-[11px] text-gray-400 text-center leading-6">
                            نماد اعتماد
                        </span>
                    </div>

                    <div class="w-[90px] h-[95px] rounded-xl bg-white border border-[#E5EAF3] flex items-center justify-center p-2">
                        <!-- کد نماد دوم -->
                        <span class="font-estedad text-[11px] text-gray-400 text-center leading-6">
                            نماد و مجوز
                        </span>
                    </div>

                </div>

            </div>


            <!-- Bottom -->
            <div class="border-t border-[#E5EAF3] py-6">

                <div class="flex flex-col md:flex-row items-center justify-between gap-4">

                    <p class="font-estedad text-xs text-gray-500">
                        طراحی و توسعه: نگار حق‌دوست
                    </p>

                    <p class="font-estedad text-xs text-gray-500 text-center">
                        تمامی حقوق مادی و معنوی این وب‌سایت متعلق به دورچی است.
                    </p>

                    <a href="#header"
                       class="font-estedad text-xs text-gray-500 hover:text-blue1 transition-colors">
                        بازگشت به بالا ↑
                    </a>

                </div>

            </div>

        </div>

    </footer>
    `;
}
