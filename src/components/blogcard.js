export function blogcard() {
    return`
    

       <section class="flex flex-row justify-between mt-20 px-36">
        <article class="flex flex-col bg-blue2 w-[487px] h-[487px] pt-16 pb-20 px pr-6 pl-16 rounded-[28px]">
          <div class="flex flex-col gap-y-[68px]">

            <div class="flex flex-col gap-y-3">
            <div class="flex flex-row justify-end items-center"><img src="/public/pic/texticon.svg" alt="texticon"></div>
            <div class="flex flex-col justify-start gap-y-2">

              <span class="flex flex-row justify-start gap-x-2">
                <img src="/public/pic/microscope.svg" alt="microscope">
                <p class="font-pelak font-medium text-lg text-blue1">ابزار</p>
              </span>

              <h2 class="font-pelak font-semibold text-[32px]">بهترین ابزار های برگزاری دوره های آنلاین</h2>

            </div>
            </div>

            <div class="flex flex-row justify-between">
              
              <p class="font-pelak font-semibold text-xl">منتشر شده <span class="font-pelak font-light text-lg text-gray-400">یک شنبه 7 مهر 1405</span></p>
              <img src="/public/pic/arrow-left.svg" alt="">
              
            </div>

          </div>
        </article>

        <article class="flex flex-col bg-[url('/public/pic/picweblog2.jpg')] w-[487px] h-[487px] pt-16 pb-20 px pr-6 pl-16 rounded-[28px]">
          <div class="flex flex-col gap-y-[68px]">

            <div class="flex flex-col gap-y-3">
            <div class="flex flex-row justify-end items-center"><img src="/public/pic/vediotexticon.svg" alt="texticon"></div>
            <div class="flex flex-col justify-start gap-y-2">

              <span class="flex flex-row justify-start gap-x-2">
                <img src="/public/pic/microscope.svg" alt="microscope">
                <p class="font-pelak font-medium text-lg text-white">عمومی</p>
              </span>

              <h2 class="font-pelak font-semibold text-[32px] text-white">از دورچی تا ارائه خدماتش<br> چه میدانید؟</h2>

            </div>
            </div>

            <div class="flex flex-row justify-between">
              
              <p class="font-pelak font-semibold text-xl text-white">منتشر شده <span class="font-pelak font-light text-lg text-gray-300">سه شنبه 20 مهر 1405</span></p>
              <img src="/public/pic/arrow-left2.svg" alt="">
              
            </div>

          </div>
        </article>

       </section>
    `;
}