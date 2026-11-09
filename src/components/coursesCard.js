export function coursesCard() {
    return`
    <div class="grid grid-cols-2 grid-rows-4 gap-x-8 gap-y-4">

                <article class="w-full border border-gray-300 bg-blue2 rounded-[20px] px-8 py-14 h-52">
                    <div class="flex flex-row justify-between items-center">

                        <div class="flex flex-col gap-y-3">
                            <div class="flex flex-row justify-start items-center gap-x-3">
                                <span class="bg-blue1 px-2 py-1 rounded-lg font-pelak font-medium text-xs text-white">زمان باقی مانده 3 روز</span>
                                <span class="bg-gray-300 px-2 py-2 rounded-lg font-pelak font-medium text-xs">رویداد</span>
                            </div>
                            <h2 class="font-pelak font-bold text-2xl">نمایشگاه نقاشی گالری نویان</h2>
                            <div class="flex flex-row">
                                <span class="font-pelak font-medium text-sm text-gray-400">زمان دوشنبه | </span>
                                <span class="font-pelak font-medium text-sm text-gray-400">ساعت 19 : 18</span>
                            </div>

                        </div>

                        <div>
                            <button class=" bg-blue1 px-11 py-5 font-pelak font-medium text-xs text-white rounded-xl">جزئیات</button>
                        </div>

                    </div>
                </article>

            </div>
    `;
}