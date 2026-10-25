export function eventcard() {
    return`
          <div class="relative bg-blue2 rounded-[20px] px-16 py-8 flex justify-between">

          <span class="absolute w-6 h-10 bg-white top-1/2 -translate-y-1/2 border border-dashed border-r-0 border-blue1 right-0 rounded-l-full"></span>
          <span class="absolute w-6 h-10 bg-white top-1/2 -translate-y-1/2 border border-dashed border-l-0 border-blue1 left-0 rounded-r-full"></span>

          <div class="flex flex-col gap-y-3">

           <span class="flex flex-row items-center gap-x-1 bg-blue1 rounded-[10px] px-2.5 py-2 w-32">
            <p class="font-pelak font-normal text-[10px] text-white">زمان باقی مانده 3 روز</p>
            <img class="h-2.5 w-2.5" src="/public/pic/timer.png" alt="icontimer">
           </span>

           <div class="flex flex-col gap-y-2">
           <h2 class="font-pelak font-bold text-xl">نمایشگاه نقاشی گالری نویان</h2>

           <p class="font-pelak font-medium text-[16px] text-gray-600">زمان دوشنبه | ساعت 19 : 18</p>
           </div>

          </div>

          <div class="flex flex-row items-center gap-x-2">
            <a class="w-32 h-14 font-pelak font-semibold text-xs px-6 py-5 text-center" href="#">جزئیات</a>
            <button class="w-32 h-14 bg-yellow rounded-2xl"><a class="font-pelak font-semibold text-xs px-9 py-5 text-center" href="#">خرید بلیط</a></button>
          </div>

        </div>
    `;
}